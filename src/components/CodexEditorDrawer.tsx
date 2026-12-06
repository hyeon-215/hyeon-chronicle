import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Download,
  ImagePlus,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  CodexBookData,
  CoverBindingTone,
  EditorSectionKey,
  FoilTone,
} from '../types/codex';
import {
  BookSpreadDescriptor,
  getChapterStartSpread,
} from '../utils/bookPagination';
import {
  exportCodexAsJson,
  importCodexFromJsonFile,
  readImageFileAsDataUrl,
} from '../utils/localCodexStorage';
import { ArchivalPlateImage } from './OrnamentalSvg';

const EDITOR_TABS: {
  key: EditorSectionKey;
  label: string;
  targetId: 'COVER' | 'TOC' | 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI' | 'VII';
}[] = [
  { key: 'cover', label: '표지·영상', targetId: 'COVER' },
  { key: 'toc', label: '속표지·목차', targetId: 'TOC' },
  { key: 'preface', label: 'I. 책머리에', targetId: 'I' },
  { key: 'synopsis', label: 'II. 시놉시스', targetId: 'II' },
  { key: 'intent', label: 'III. 연출 의도', targetId: 'III' },
  { key: 'characters', label: 'IV. 인물들', targetId: 'IV' },
  { key: 'timeline', label: 'V. 연보', targetId: 'V' },
  { key: 'stillCuts', label: 'VI. 장면들', targetId: 'VI' },
  { key: 'colophon', label: 'VII. 만든 이들', targetId: 'VII' },
];

interface CodexEditorDrawerProps {
  data: CodexBookData;
  spreads: BookSpreadDescriptor[];
  activeSpread: number;
  saveStatusText: string;
  onUpdateData: (updater: (prev: CodexBookData) => CodexBookData) => void;
  onReplaceData: (nextData: CodexBookData) => void;
  onResetToDefault: () => Promise<void>;
  onSelectSpread: (spreadIndex: number) => void;
  onClose: () => void;
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-xs font-medium text-[#d8ccb4] mb-1">
      {children}
    </label>
  );
}

function TextInput({
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: 'text' | 'url';
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2 text-xs sm:text-[13px] rounded-xs bg-[#14120f] border border-[#c9ac72]/25 text-[#ede4cf] placeholder:text-[#7c7161] focus:outline-none focus:border-[#c9ac72]"
    />
  );
}

function TextAreaInput({
  value,
  onChange,
  rows = 3,
  placeholder,
}: {
  value: string;
  onChange: (val: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      placeholder={placeholder}
      className="w-full px-3 py-2 text-xs sm:text-[13px] leading-relaxed rounded-xs bg-[#14120f] border border-[#c9ac72]/25 text-[#ede4cf] placeholder:text-[#7c7161] focus:outline-none focus:border-[#c9ac72]"
    />
  );
}

function ImageSlotEditor({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isReading, setIsReading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setIsReading(true);
    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      onChange(dataUrl);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : '이미지 업로드에 실패했습니다.');
    } finally {
      setIsReading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="p-3 rounded-xs bg-[#181512] border border-[#c9ac72]/20 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#d7c294]">{label}</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={isReading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-xs bg-[#213729] text-[#ede4cf] border border-[#c9ac72]/35 hover:bg-[#2a4534] disabled:opacity-50"
          >
            <ImagePlus className="w-3.5 h-3.5" />
            {isReading ? '처리 중...' : '파일 선택'}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="px-2 py-1 text-[11px] rounded-xs border border-red-400/30 text-red-300 hover:bg-red-500/15"
            >
              비우기
            </button>
          )}
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="flex items-center gap-3">
        <div className="w-16 h-16 shrink-0 rounded-xs overflow-hidden border border-[#c9ac72]/25 bg-[#12100d]">
          <ArchivalPlateImage
            src={value}
            alt={label}
            className="w-full h-full"
            emptyCaption="비어 있음"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[11px] text-[#9b8f7d] mb-1">또는 이미지 URL 입력</p>
          <TextInput
            value={value.startsWith('data:') ? '' : value}
            onChange={onChange}
            placeholder={
              value.startsWith('data:')
                ? '로컬 이미지가 등록되었습니다'
                : 'https://...'
            }
          />
        </div>
      </div>

      {uploadError && <p className="text-[11px] text-red-300">{uploadError}</p>}
    </div>
  );
}

function moveItem<T>(arr: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (target < 0 || target >= arr.length) return arr;
  const copy = [...arr];
  const [item] = copy.splice(index, 1);
  copy.splice(target, 0, item);
  return copy;
}

export function CodexEditorDrawer({
  data,
  spreads,
  activeSpread,
  saveStatusText,
  onUpdateData,
  onReplaceData,
  onResetToDefault,
  onSelectSpread,
  onClose,
}: CodexEditorDrawerProps) {
  const currentDescriptor = spreads[activeSpread] ?? spreads[0];
  const activeTab: EditorSectionKey =
    EDITOR_TABS.find((t) => t.targetId === currentDescriptor?.chapterId)?.key ?? 'cover';

  const jsonInputRef = useRef<HTMLInputElement | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleJsonImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    try {
      const imported = await importCodexFromJsonFile(file);
      onReplaceData(imported);
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'JSON 불러오기에 실패했습니다.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <aside
      aria-label="책 편집 스튜디오"
      className="w-full lg:w-[440px] xl:w-[470px] shrink-0 bg-[#1a1713] border-t lg:border-t-0 lg:border-l border-[#c9ac72]/25 flex flex-col h-[560px] lg:h-[calc(100vh-64px)] lg:sticky lg:top-16"
    >
      {/* Editor Header */}
      <div className="px-4 py-3 border-b border-[#c9ac72]/20 flex items-center justify-between gap-3 bg-[#14120f]">
        <div>
          <h2 className="text-sm font-semibold text-[#e6d5b2]">로컬 편집기</h2>
          <p className="text-[11px] text-[#9b8f7d]">{saveStatusText}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="편집기 닫기"
          className="p-1.5 rounded-xs text-[#cfc3ad] hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Local Backup & Reset Bar */}
      <div className="px-4 py-2.5 border-b border-[#c9ac72]/15 bg-[#161310] flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => exportCodexAsJson(data)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium rounded-xs bg-[#213729] text-[#ede4cf] border border-[#c9ac72]/35 hover:bg-[#2a4534]"
        >
          <Download className="w-3.5 h-3.5" />
          JSON 백업
        </button>

        <button
          type="button"
          onClick={() => jsonInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium rounded-xs bg-[#221e19] text-[#dfd4be] border border-[#c9ac72]/25 hover:bg-[#2c2620]"
        >
          <Upload className="w-3.5 h-3.5" />
          JSON 불러오기
        </button>
        <input
          ref={jsonInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleJsonImport}
          className="hidden"
        />

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium rounded-xs text-[#cfc3ad] border border-white/15 hover:bg-white/5 ml-auto"
          >
            <RotateCcw className="w-3 h-3" />
            초기화
          </button>
        ) : (
          <div className="flex items-center gap-1.5 ml-auto">
            <button
              type="button"
              onClick={async () => {
                await onResetToDefault();
                setConfirmReset(false);
              }}
              className="px-2.5 py-1 text-[11px] font-semibold rounded-xs bg-[#7b2b22] text-white hover:bg-[#96362b]"
            >
              초기화 확인
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-2 py-1 text-[11px] rounded-xs border border-white/20 text-[#cfc3ad]"
            >
              취소
            </button>
          </div>
        )}

        {importError && (
          <p className="w-full text-[11px] text-red-300 mt-1">{importError}</p>
        )}
      </div>

      {/* Synced Chapter Tabs */}
      <div className="px-3 py-2 border-b border-[#c9ac72]/15 bg-[#171411] flex flex-wrap gap-1">
        {EDITOR_TABS.map((tab) => {
          const active = tab.key === activeTab;
          const target = getChapterStartSpread(spreads, tab.targetId);
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onSelectSpread(target.spreadIndex)}
              className={`px-2 py-1 text-[11px] font-medium rounded-xs transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[#213729] text-[#ede4cf] border border-[#c9ac72]/40'
                  : 'text-[#b5a996] hover:text-[#ede4cf] hover:bg-white/5 border border-transparent'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Scrollable Editor Form */}
      <div className="flex-1 overflow-y-auto codex-scroll p-4 space-y-4">
        {/* COVER & VIDEO */}
        {activeTab === 'cover' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <FieldLabel>표지 재질 색상</FieldLabel>
                <select
                  value={data.meta.coverTone}
                  onChange={(e) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      meta: { ...prev.meta, coverTone: e.target.value as CoverBindingTone },
                    }))
                  }
                  className="w-full px-2.5 py-2 text-xs rounded-xs bg-[#14120f] border border-[#c9ac72]/25 text-[#ede4cf]"
                >
                  <option value="forest-green">짙은 숲 녹색 양장</option>
                  <option value="aged-leather">오래된 암갈색 가죽</option>
                  <option value="slate-green">딥 슬레이트 그린</option>
                </select>
              </div>
              <div>
                <FieldLabel>금박 활자 톤</FieldLabel>
                <select
                  value={data.meta.foilTone}
                  onChange={(e) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      meta: { ...prev.meta, foilTone: e.target.value as FoilTone },
                    }))
                  }
                  className="w-full px-2.5 py-2 text-xs rounded-xs bg-[#14120f] border border-[#c9ac72]/25 text-[#ede4cf]"
                >
                  <option value="antique-gold">앤틱 골드</option>
                  <option value="muted-brass">차분한 황동</option>
                  <option value="warm-ochre">온기 있는 금빛</option>
                </select>
              </div>
            </div>

            <div>
              <FieldLabel>책 제목</FieldLabel>
              <TextInput
                value={data.meta.title}
                onChange={(val) =>
                  onUpdateData((prev) => ({
                    ...prev,
                    meta: { ...prev.meta, title: val, headerBrand: val },
                  }))
                }
              />
            </div>

            <div>
              <FieldLabel>표지 부제 (최소 표기)</FieldLabel>
              <TextInput
                value={data.meta.coverSubtitle}
                onChange={(val) =>
                  onUpdateData((prev) => ({
                    ...prev,
                    meta: { ...prev.meta, coverSubtitle: val },
                  }))
                }
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <FieldLabel>표지 상단 각인</FieldLabel>
                <TextInput
                  value={data.cover.topInscription}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      cover: { ...prev.cover, topInscription: val },
                    }))
                  }
                />
              </div>
              <div>
                <FieldLabel>표지 하단 연도 표기</FieldLabel>
                <TextInput
                  value={data.cover.bottomMark}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      cover: { ...prev.cover, bottomMark: val },
                    }))
                  }
                />
              </div>
            </div>

            <ImageSlotEditor
              label="표지 삽화 / 썸네일 (선택 사항)"
              value={data.cover.thumbnailImage}
              onChange={(val) =>
                onUpdateData((prev) => ({
                  ...prev,
                  cover: { ...prev.cover, thumbnailImage: val },
                }))
              }
            />

            <div className="pt-3 border-t border-[#c9ac72]/15 space-y-3">
              <p className="text-xs font-semibold text-[#d7c294]">본편 영상 재생 연결</p>
              <div>
                <FieldLabel>영상 URL (YouTube, Vimeo, MP4 또는 상영 페이지)</FieldLabel>
                <TextInput
                  type="url"
                  value={data.meta.externalVideoUrl}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      meta: { ...prev.meta, externalVideoUrl: val },
                    }))
                  }
                  placeholder="https://youtube.com/... 또는 https://vimeo.com/..."
                />
              </div>
              <div>
                <FieldLabel>영상 버튼 문구</FieldLabel>
                <TextInput
                  value={data.meta.externalVideoButtonLabel}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      meta: { ...prev.meta, externalVideoButtonLabel: val },
                    }))
                  }
                />
              </div>
              <div>
                <FieldLabel>영상 안내 문구</FieldLabel>
                <TextInput
                  value={data.meta.externalVideoNote}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      meta: { ...prev.meta, externalVideoNote: val },
                    }))
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* TOC */}
        {activeTab === 'toc' && (
          <div className="space-y-4">
            <div>
              <FieldLabel>속표지 상단 표기</FieldLabel>
              <TextInput
                value={data.innerTitle.halfTitleNote}
                onChange={(val) =>
                  onUpdateData((prev) => ({
                    ...prev,
                    innerTitle: { ...prev.innerTitle, halfTitleNote: val },
                  }))
                }
              />
            </div>
            <div>
              <FieldLabel>속표지 설명 문구</FieldLabel>
              <TextAreaInput
                rows={2}
                value={data.innerTitle.editionLine}
                onChange={(val) =>
                  onUpdateData((prev) => ({
                    ...prev,
                    innerTitle: { ...prev.innerTitle, editionLine: val },
                  }))
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <FieldLabel>제작 기록 이름</FieldLabel>
                <TextInput
                  value={data.meta.studioImprint}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      meta: { ...prev.meta, studioImprint: val },
                    }))
                  }
                />
              </div>
              <div>
                <FieldLabel>연도</FieldLabel>
                <TextInput
                  value={data.meta.year}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      meta: { ...prev.meta, year: val },
                    }))
                  }
                />
              </div>
            </div>

            <div className="pt-3 border-t border-[#c9ac72]/15 space-y-2.5">
              <p className="text-xs font-semibold text-[#d7c294]">7개 장 목차 표기</p>
              {data.innerTitle.chapters.map((ch, idx) => (
                <div
                  key={ch.chapterId}
                  className="p-2.5 rounded-xs bg-[#14120f] border border-[#c9ac72]/15 space-y-2"
                >
                  <div className="grid grid-cols-[56px_1fr] gap-2">
                    <TextInput
                      value={ch.romanNumeral}
                      onChange={(val) =>
                        onUpdateData((prev) => {
                          const chapters = [...prev.innerTitle.chapters];
                          chapters[idx] = { ...ch, romanNumeral: val };
                          return { ...prev, innerTitle: { ...prev.innerTitle, chapters } };
                        })
                      }
                    />
                    <TextInput
                      value={ch.title}
                      onChange={(val) =>
                        onUpdateData((prev) => {
                          const chapters = [...prev.innerTitle.chapters];
                          chapters[idx] = { ...ch, title: val };
                          return { ...prev, innerTitle: { ...prev.innerTitle, chapters } };
                        })
                      }
                    />
                  </div>
                  <TextInput
                    value={ch.shortDesc}
                    onChange={(val) =>
                      onUpdateData((prev) => {
                        const chapters = [...prev.innerTitle.chapters];
                        chapters[idx] = { ...ch, shortDesc: val };
                        return { ...prev, innerTitle: { ...prev.innerTitle, chapters } };
                      })
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* I. PREFACE */}
        {activeTab === 'preface' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <FieldLabel>제목</FieldLabel>
                <TextInput
                  value={data.preface.title}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      preface: { ...prev.preface, title: val },
                    }))
                  }
                />
              </div>
              <div>
                <FieldLabel>부제</FieldLabel>
                <TextInput
                  value={data.preface.subtitle}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      preface: { ...prev.preface, subtitle: val },
                    }))
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <FieldLabel>책머리에 문단</FieldLabel>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateData((prev) => ({
                      ...prev,
                      preface: {
                        ...prev.preface,
                        paragraphs: [...prev.preface.paragraphs, '새 문단을 입력하세요.'],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1 text-[11px] text-[#d7c294] hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  문단 추가
                </button>
              </div>
              {data.preface.paragraphs.map((para, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-[#9b8f7d]">
                    <span>문단 {idx + 1}</span>
                    {data.preface.paragraphs.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateData((prev) => ({
                            ...prev,
                            preface: {
                              ...prev.preface,
                              paragraphs: prev.preface.paragraphs.filter((_, i) => i !== idx),
                            },
                          }))
                        }
                        className="text-red-300 hover:underline"
                      >
                        삭제
                      </button>
                    )}
                  </div>
                  <TextAreaInput
                    rows={3}
                    value={para}
                    onChange={(val) =>
                      onUpdateData((prev) => {
                        const paragraphs = [...prev.preface.paragraphs];
                        paragraphs[idx] = val;
                        return { ...prev, preface: { ...prev.preface, paragraphs } };
                      })
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* II. SYNOPSIS */}
        {activeTab === 'synopsis' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <FieldLabel>제목</FieldLabel>
                <TextInput
                  value={data.synopsisSection.title}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      synopsisSection: { ...prev.synopsisSection, title: val },
                    }))
                  }
                />
              </div>
              <div>
                <FieldLabel>부제</FieldLabel>
                <TextInput
                  value={data.synopsisSection.subtitle}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      synopsisSection: { ...prev.synopsisSection, subtitle: val },
                    }))
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <FieldLabel>시놉시스 문단 (2페이지 자동 분배)</FieldLabel>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateData((prev) => ({
                      ...prev,
                      synopsisSection: {
                        ...prev.synopsisSection,
                        paragraphs: [...prev.synopsisSection.paragraphs, '새 문단을 입력하세요.'],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1 text-[11px] text-[#d7c294] hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  문단 추가
                </button>
              </div>
              {data.synopsisSection.paragraphs.map((para, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-[#9b8f7d]">
                    <span>문단 {idx + 1}</span>
                    {data.synopsisSection.paragraphs.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateData((prev) => ({
                            ...prev,
                            synopsisSection: {
                              ...prev.synopsisSection,
                              paragraphs: prev.synopsisSection.paragraphs.filter(
                                (_, i) => i !== idx
                              ),
                            },
                          }))
                        }
                        className="text-red-300 hover:underline"
                      >
                        삭제
                      </button>
                    )}
                  </div>
                  <TextAreaInput
                    rows={3}
                    value={para}
                    onChange={(val) =>
                      onUpdateData((prev) => {
                        const paragraphs = [...prev.synopsisSection.paragraphs];
                        paragraphs[idx] = val;
                        return {
                          ...prev,
                          synopsisSection: { ...prev.synopsisSection, paragraphs },
                        };
                      })
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* III. INTENT */}
        {activeTab === 'intent' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <FieldLabel>제목</FieldLabel>
                <TextInput
                  value={data.intentSection.title}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      intentSection: { ...prev.intentSection, title: val },
                    }))
                  }
                />
              </div>
              <div>
                <FieldLabel>부제</FieldLabel>
                <TextInput
                  value={data.intentSection.subtitle}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      intentSection: { ...prev.intentSection, subtitle: val },
                    }))
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <FieldLabel>연출 의도 문단</FieldLabel>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateData((prev) => ({
                      ...prev,
                      intentSection: {
                        ...prev.intentSection,
                        paragraphs: [...prev.intentSection.paragraphs, '새 문단을 입력하세요.'],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1 text-[11px] text-[#d7c294] hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  문단 추가
                </button>
              </div>
              {data.intentSection.paragraphs.map((para, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-[#9b8f7d]">
                    <span>문단 {idx + 1}</span>
                    {data.intentSection.paragraphs.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateData((prev) => ({
                            ...prev,
                            intentSection: {
                              ...prev.intentSection,
                              paragraphs: prev.intentSection.paragraphs.filter(
                                (_, i) => i !== idx
                              ),
                            },
                          }))
                        }
                        className="text-red-300 hover:underline"
                      >
                        삭제
                      </button>
                    )}
                  </div>
                  <TextAreaInput
                    rows={3}
                    value={para}
                    onChange={(val) =>
                      onUpdateData((prev) => {
                        const paragraphs = [...prev.intentSection.paragraphs];
                        paragraphs[idx] = val;
                        return { ...prev, intentSection: { ...prev.intentSection, paragraphs } };
                      })
                    }
                  />
                </div>
              ))}
            </div>

            <div>
              <FieldLabel>마지막 질문 문장</FieldLabel>
              <TextInput
                value={data.intentSection.closingQuestion}
                onChange={(val) =>
                  onUpdateData((prev) => ({
                    ...prev,
                    intentSection: { ...prev.intentSection, closingQuestion: val },
                  }))
                }
              />
            </div>
          </div>
        )}

        {/* IV. CHARACTERS */}
        {activeTab === 'characters' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#d7c294]">
                등장인물 ({data.charactersSection.items.length}명)
              </span>
              <button
                type="button"
                onClick={() =>
                  onUpdateData((prev) => ({
                    ...prev,
                    charactersSection: {
                      ...prev.charactersSection,
                      items: [
                        ...prev.charactersSection.items,
                        {
                          id: `char-${Date.now()}`,
                          orderLabel: String(prev.charactersSection.items.length + 1),
                          name: '새 인물',
                          englishSubtitle: 'NEW CHARACTER',
                          role: '인물 역할',
                          paragraphs: ['인물 설명을 입력하세요.'],
                          portraitImage: '',
                        },
                      ],
                    },
                  }))
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-xs bg-[#213729] text-[#ede4cf] border border-[#c9ac72]/35"
              >
                <Plus className="w-3.5 h-3.5" />
                인물 추가
              </button>
            </div>

            <div className="space-y-4">
              {data.charactersSection.items.map((char, idx) => (
                <div
                  key={char.id}
                  className="p-3 rounded-xs bg-[#14120f] border border-[#c9ac72]/20 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#d7c294]">
                      {char.orderLabel}. {char.name}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() =>
                          onUpdateData((prev) => ({
                            ...prev,
                            charactersSection: {
                              ...prev.charactersSection,
                              items: moveItem(prev.charactersSection.items, idx, -1),
                            },
                          }))
                        }
                        className="p-1 text-[#cfc3ad] disabled:opacity-30 hover:bg-white/10 rounded-xs"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === data.charactersSection.items.length - 1}
                        onClick={() =>
                          onUpdateData((prev) => ({
                            ...prev,
                            charactersSection: {
                              ...prev.charactersSection,
                              items: moveItem(prev.charactersSection.items, idx, 1),
                            },
                          }))
                        }
                        className="p-1 text-[#cfc3ad] disabled:opacity-30 hover:bg-white/10 rounded-xs"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateData((prev) => ({
                            ...prev,
                            charactersSection: {
                              ...prev.charactersSection,
                              items: prev.charactersSection.items.filter((c) => c.id !== char.id),
                            },
                          }))
                        }
                        className="p-1 text-red-300 hover:bg-red-500/15 rounded-xs"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <ImageSlotEditor
                    label="인물 초상 / 실루엣 이미지"
                    value={char.portraitImage}
                    onChange={(val) =>
                      onUpdateData((prev) => {
                        const items = [...prev.charactersSection.items];
                        items[idx] = { ...char, portraitImage: val };
                        return {
                          ...prev,
                          charactersSection: { ...prev.charactersSection, items },
                        };
                      })
                    }
                  />

                  <div className="grid grid-cols-[64px_1fr] gap-2">
                    <div>
                      <FieldLabel>번호</FieldLabel>
                      <TextInput
                        value={char.orderLabel}
                        onChange={(val) =>
                          onUpdateData((prev) => {
                            const items = [...prev.charactersSection.items];
                            items[idx] = { ...char, orderLabel: val };
                            return {
                              ...prev,
                              charactersSection: { ...prev.charactersSection, items },
                            };
                          })
                        }
                      />
                    </div>
                    <div>
                      <FieldLabel>이름</FieldLabel>
                      <TextInput
                        value={char.name}
                        onChange={(val) =>
                          onUpdateData((prev) => {
                            const items = [...prev.charactersSection.items];
                            items[idx] = { ...char, name: val };
                            return {
                              ...prev,
                              charactersSection: { ...prev.charactersSection, items },
                            };
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <FieldLabel>영문 표기</FieldLabel>
                      <TextInput
                        value={char.englishSubtitle}
                        onChange={(val) =>
                          onUpdateData((prev) => {
                            const items = [...prev.charactersSection.items];
                            items[idx] = { ...char, englishSubtitle: val };
                            return {
                              ...prev,
                              charactersSection: { ...prev.charactersSection, items },
                            };
                          })
                        }
                      />
                    </div>
                    <div>
                      <FieldLabel>역할</FieldLabel>
                      <TextInput
                        value={char.role}
                        onChange={(val) =>
                          onUpdateData((prev) => {
                            const items = [...prev.charactersSection.items];
                            items[idx] = { ...char, role: val };
                            return {
                              ...prev,
                              charactersSection: { ...prev.charactersSection, items },
                            };
                          })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <FieldLabel>인물 설명 (줄바꿈으로 문단 구분)</FieldLabel>
                    <TextAreaInput
                      rows={4}
                      value={char.paragraphs.join('\n\n')}
                      onChange={(val) =>
                        onUpdateData((prev) => {
                          const items = [...prev.charactersSection.items];
                          const paragraphs = val
                            .split(/\n{2,}/)
                            .map((s) => s.trim())
                            .filter(Boolean);
                          items[idx] = {
                            ...char,
                            paragraphs: paragraphs.length > 0 ? paragraphs : [''],
                          };
                          return {
                            ...prev,
                            charactersSection: { ...prev.charactersSection, items },
                          };
                        })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* V. TIMELINE */}
        {activeTab === 'timeline' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#d7c294]">
                제작의 연보 ({data.timelineSection.entries.length}단계)
              </span>
              <button
                type="button"
                onClick={() =>
                  onUpdateData((prev) => ({
                    ...prev,
                    timelineSection: {
                      ...prev.timelineSection,
                      entries: [
                        ...prev.timelineSection.entries,
                        {
                          id: `tl-${Date.now()}`,
                          recordLabel: '새 기록.',
                          subtitle: '단계 제목',
                          description: '단계 설명을 입력하세요.',
                        },
                      ],
                    },
                  }))
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-xs bg-[#213729] text-[#ede4cf] border border-[#c9ac72]/35"
              >
                <Plus className="w-3.5 h-3.5" />
                기록 추가
              </button>
            </div>

            <div className="space-y-3">
              {data.timelineSection.entries.map((entry, idx) => (
                <div
                  key={entry.id}
                  className="p-3 rounded-xs bg-[#14120f] border border-[#c9ac72]/20 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#d7c294]">
                      {entry.recordLabel}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() =>
                          onUpdateData((prev) => ({
                            ...prev,
                            timelineSection: {
                              ...prev.timelineSection,
                              entries: moveItem(prev.timelineSection.entries, idx, -1),
                            },
                          }))
                        }
                        className="p-1 text-[#cfc3ad] disabled:opacity-30 hover:bg-white/10 rounded-xs"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === data.timelineSection.entries.length - 1}
                        onClick={() =>
                          onUpdateData((prev) => ({
                            ...prev,
                            timelineSection: {
                              ...prev.timelineSection,
                              entries: moveItem(prev.timelineSection.entries, idx, 1),
                            },
                          }))
                        }
                        className="p-1 text-[#cfc3ad] disabled:opacity-30 hover:bg-white/10 rounded-xs"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateData((prev) => ({
                            ...prev,
                            timelineSection: {
                              ...prev.timelineSection,
                              entries: prev.timelineSection.entries.filter((t) => t.id !== entry.id),
                            },
                          }))
                        }
                        className="p-1 text-red-300 hover:bg-red-500/15 rounded-xs"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <FieldLabel>기록 제목</FieldLabel>
                    <TextInput
                      value={entry.recordLabel}
                      onChange={(val) =>
                        onUpdateData((prev) => {
                          const entries = [...prev.timelineSection.entries];
                          entries[idx] = { ...entry, recordLabel: val };
                          return {
                            ...prev,
                            timelineSection: { ...prev.timelineSection, entries },
                          };
                        })
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel>세부 단계명</FieldLabel>
                    <TextInput
                      value={entry.subtitle}
                      onChange={(val) =>
                        onUpdateData((prev) => {
                          const entries = [...prev.timelineSection.entries];
                          entries[idx] = { ...entry, subtitle: val };
                          return {
                            ...prev,
                            timelineSection: { ...prev.timelineSection, entries },
                          };
                        })
                      }
                    />
                  </div>
                  <div>
                    <FieldLabel>기록 설명</FieldLabel>
                    <TextAreaInput
                      rows={3}
                      value={entry.description}
                      onChange={(val) =>
                        onUpdateData((prev) => {
                          const entries = [...prev.timelineSection.entries];
                          entries[idx] = { ...entry, description: val };
                          return {
                            ...prev,
                            timelineSection: { ...prev.timelineSection, entries },
                          };
                        })
                      }
                    />
                  </div>
                  <ImageSlotEditor
                    label="제작 과정 이미지 (선택 사항)"
                    value={entry.thumbnailImage ?? ''}
                    onChange={(val) =>
                      onUpdateData((prev) => {
                        const entries = [...prev.timelineSection.entries];
                        entries[idx] = { ...entry, thumbnailImage: val || undefined };
                        return {
                          ...prev,
                          timelineSection: { ...prev.timelineSection, entries },
                        };
                      })
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VI. STILL CUTS */}
        {activeTab === 'stillCuts' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#d7c294]">
                이야기의 장면들 ({data.stillCutsSection.items.length}장)
              </span>
              <button
                type="button"
                onClick={() =>
                  onUpdateData((prev) => ({
                    ...prev,
                    stillCutsSection: {
                      ...prev.stillCutsSection,
                      items: [
                        ...prev.stillCutsSection.items,
                        {
                          id: `still-${Date.now()}`,
                          sceneNumber: String(prev.stillCutsSection.items.length + 1).padStart(
                            2,
                            '0'
                          ),
                          title: '새 장면',
                          description: '장면 설명을 입력하세요.',
                          image: '',
                        },
                      ],
                    },
                  }))
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-xs bg-[#213729] text-[#ede4cf] border border-[#c9ac72]/35"
              >
                <Plus className="w-3.5 h-3.5" />
                장면 추가
              </button>
            </div>

            <div className="space-y-4">
              {data.stillCutsSection.items.map((still, idx) => (
                <div
                  key={still.id}
                  className="p-3 rounded-xs bg-[#14120f] border border-[#c9ac72]/20 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#d7c294]">
                      {still.sceneNumber}. {still.title}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() =>
                          onUpdateData((prev) => ({
                            ...prev,
                            stillCutsSection: {
                              ...prev.stillCutsSection,
                              items: moveItem(prev.stillCutsSection.items, idx, -1),
                            },
                          }))
                        }
                        className="p-1 text-[#cfc3ad] disabled:opacity-30 hover:bg-white/10 rounded-xs"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === data.stillCutsSection.items.length - 1}
                        onClick={() =>
                          onUpdateData((prev) => ({
                            ...prev,
                            stillCutsSection: {
                              ...prev.stillCutsSection,
                              items: moveItem(prev.stillCutsSection.items, idx, 1),
                            },
                          }))
                        }
                        className="p-1 text-[#cfc3ad] disabled:opacity-30 hover:bg-white/10 rounded-xs"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateData((prev) => ({
                            ...prev,
                            stillCutsSection: {
                              ...prev.stillCutsSection,
                              items: prev.stillCutsSection.items.filter((s) => s.id !== still.id),
                            },
                          }))
                        }
                        className="p-1 text-red-300 hover:bg-red-500/15 rounded-xs"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <ImageSlotEditor
                    label="스틸컷 이미지"
                    value={still.image}
                    onChange={(val) =>
                      onUpdateData((prev) => {
                        const items = [...prev.stillCutsSection.items];
                        items[idx] = { ...still, image: val };
                        return {
                          ...prev,
                          stillCutsSection: { ...prev.stillCutsSection, items },
                        };
                      })
                    }
                  />

                  <div className="grid grid-cols-[72px_1fr] gap-2">
                    <div>
                      <FieldLabel>번호</FieldLabel>
                      <TextInput
                        value={still.sceneNumber}
                        onChange={(val) =>
                          onUpdateData((prev) => {
                            const items = [...prev.stillCutsSection.items];
                            items[idx] = { ...still, sceneNumber: val };
                            return {
                              ...prev,
                              stillCutsSection: { ...prev.stillCutsSection, items },
                            };
                          })
                        }
                      />
                    </div>
                    <div>
                      <FieldLabel>장면 제목</FieldLabel>
                      <TextInput
                        value={still.title}
                        onChange={(val) =>
                          onUpdateData((prev) => {
                            const items = [...prev.stillCutsSection.items];
                            items[idx] = { ...still, title: val };
                            return {
                              ...prev,
                              stillCutsSection: { ...prev.stillCutsSection, items },
                            };
                          })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <FieldLabel>장면 설명</FieldLabel>
                    <TextAreaInput
                      rows={2}
                      value={still.description}
                      onChange={(val) =>
                        onUpdateData((prev) => {
                          const items = [...prev.stillCutsSection.items];
                          items[idx] = { ...still, description: val };
                          return {
                            ...prev,
                            stillCutsSection: { ...prev.stillCutsSection, items },
                          };
                        })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            <div>
              <FieldLabel>마지막 페이지 문장</FieldLabel>
              <TextInput
                value={data.stillCutsSection.closingLine}
                onChange={(val) =>
                  onUpdateData((prev) => ({
                    ...prev,
                    stillCutsSection: { ...prev.stillCutsSection, closingLine: val },
                  }))
                }
              />
            </div>
          </div>
        )}

        {/* VII. COLOPHON */}
        {activeTab === 'colophon' && (
          <div className="space-y-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#d7c294]">
                  {data.colophonSection.voiceCastHeading}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateData((prev) => ({
                      ...prev,
                      colophonSection: {
                        ...prev.colophonSection,
                        voiceCast: [
                          ...prev.colophonSection.voiceCast,
                          { id: `voice-${Date.now()}`, role: '배역', name: '성우 이름 입력' },
                        ],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1 text-[11px] text-[#d7c294] hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  추가
                </button>
              </div>
              {data.colophonSection.voiceCast.map((item, idx) => (
                <div key={item.id} className="grid grid-cols-[1fr_1fr_auto] gap-2 items-center">
                  <TextInput
                    value={item.role}
                    onChange={(val) =>
                      onUpdateData((prev) => {
                        const voiceCast = [...prev.colophonSection.voiceCast];
                        voiceCast[idx] = { ...item, role: val };
                        return { ...prev, colophonSection: { ...prev.colophonSection, voiceCast } };
                      })
                    }
                  />
                  <TextInput
                    value={item.name}
                    onChange={(val) =>
                      onUpdateData((prev) => {
                        const voiceCast = [...prev.colophonSection.voiceCast];
                        voiceCast[idx] = { ...item, name: val };
                        return { ...prev, colophonSection: { ...prev.colophonSection, voiceCast } };
                      })
                    }
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateData((prev) => ({
                        ...prev,
                        colophonSection: {
                          ...prev.colophonSection,
                          voiceCast: prev.colophonSection.voiceCast.filter((v) => v.id !== item.id),
                        },
                      }))
                    }
                    className="p-1.5 text-red-300 hover:bg-red-500/15 rounded-xs"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#c9ac72]/15 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#d7c294]">
                  {data.colophonSection.productionHeading}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateData((prev) => ({
                      ...prev,
                      colophonSection: {
                        ...prev.colophonSection,
                        productionCrew: [
                          ...prev.colophonSection.productionCrew,
                          { id: `crew-${Date.now()}`, role: '역할', name: '이름 입력' },
                        ],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1 text-[11px] text-[#d7c294] hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  추가
                </button>
              </div>
              {data.colophonSection.productionCrew.map((item, idx) => (
                <div key={item.id} className="grid grid-cols-[1fr_1fr_auto] gap-2 items-center">
                  <TextInput
                    value={item.role}
                    onChange={(val) =>
                      onUpdateData((prev) => {
                        const productionCrew = [...prev.colophonSection.productionCrew];
                        productionCrew[idx] = { ...item, role: val };
                        return {
                          ...prev,
                          colophonSection: { ...prev.colophonSection, productionCrew },
                        };
                      })
                    }
                  />
                  <TextInput
                    value={item.name}
                    onChange={(val) =>
                      onUpdateData((prev) => {
                        const productionCrew = [...prev.colophonSection.productionCrew];
                        productionCrew[idx] = { ...item, name: val };
                        return {
                          ...prev,
                          colophonSection: { ...prev.colophonSection, productionCrew },
                        };
                      })
                    }
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateData((prev) => ({
                        ...prev,
                        colophonSection: {
                          ...prev.colophonSection,
                          productionCrew: prev.colophonSection.productionCrew.filter(
                            (v) => v.id !== item.id
                          ),
                        },
                      }))
                    }
                    className="p-1.5 text-red-300 hover:bg-red-500/15 rounded-xs"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#c9ac72]/15">
              <FieldLabel>판권기 맺음 문장</FieldLabel>
              <TextInput
                value={data.colophonSection.closingLine}
                onChange={(val) =>
                  onUpdateData((prev) => ({
                    ...prev,
                    colophonSection: { ...prev.colophonSection, closingLine: val },
                  }))
                }
              />
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
