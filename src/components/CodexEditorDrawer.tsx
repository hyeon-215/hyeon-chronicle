import React, { useEffect, useRef, useState } from 'react';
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
  TimelineIllustrationKey,
} from '../types/codex';
import {
  BookPageDescriptor,
  BookSpreadDescriptor,
  getChapterStartSpread,
} from '../utils/bookPagination';
import {
  exportCodexAsJson,
  importCodexFromJsonFile,
  readImageFileAsDataUrl,
} from '../utils/localCodexStorage';
import {
  ArchivalPlateImage,
  TimelineWoodcutIllustration,
} from './OrnamentalSvg';

const EDITOR_TABS: {
  key: EditorSectionKey;
  label: string;
  targetId: 'COVER' | 'TOC' | 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI';
}[] = [
  { key: 'cover', label: '표지·영상', targetId: 'COVER' },
  { key: 'toc', label: '1면 차례', targetId: 'TOC' },
  { key: 'preface', label: '2면 책머리', targetId: 'I' },
  { key: 'synopsis', label: '3면 시놉시스', targetId: 'II' },
  { key: 'intent', label: '4면 연출의도', targetId: 'III' },
  { key: 'characters', label: '5~8면 인물', targetId: 'IV' },
  { key: 'timeline', label: '9~11면 연보', targetId: 'V' },
  { key: 'stillCuts', label: '12~15면 장면·영상', targetId: 'VI' },
];

const TIMELINE_KEYS: TimelineIllustrationKey[] = [
  'seed',
  'script',
  'visual',
  'storyboard',
  'animation',
  'post',
];

function pageMatchesTab(page: BookPageDescriptor | null, tab: EditorSectionKey): boolean {
  if (!page) return false;
  switch (tab) {
    case 'toc':
      return page.kind === 'toc';
    case 'preface':
      return page.kind === 'preface';
    case 'synopsis':
      return page.kind === 'synopsis';
    case 'intent':
      return page.kind === 'intent';
    case 'characters':
      return page.kind === 'character';
    case 'timeline':
      return page.kind === 'timeline';
    case 'stillCuts':
      return page.kind === 'stillCuts' || page.kind === 'videoFinale';
    default:
      return false;
  }
}

function getDefaultTabForSpread(spread: BookSpreadDescriptor | undefined): EditorSectionKey {
  if (!spread || spread.spreadIndex === 0) return 'cover';
  const left = spread.leftPage;
  if (!left) return 'cover';
  switch (left.kind) {
    case 'toc':
      return 'toc';
    case 'preface':
      return 'preface';
    case 'synopsis':
      return 'synopsis';
    case 'intent':
      return 'intent';
    case 'character':
      return 'characters';
    case 'timeline':
      return 'timeline';
    case 'stillCuts':
    case 'videoFinale':
      return 'stillCuts';
    default:
      return 'cover';
  }
}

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
      className="w-full px-3 py-2 text-xs sm:text-[13px] rounded-xs bg-[#14171c] border border-[#d4af37]/25 text-[#ede4cf] placeholder:text-[#7c756a] focus:outline-none focus:border-[#d4af37]"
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
      className="w-full px-3 py-2 text-xs sm:text-[13px] leading-relaxed rounded-xs bg-[#14171c] border border-[#d4af37]/25 text-[#ede4cf] placeholder:text-[#7c756a] focus:outline-none focus:border-[#d4af37]"
    />
  );
}

function ImageSlotEditor({
  label,
  value,
  onChange,
  fallbackNode,
}: {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  fallbackNode?: React.ReactNode;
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
    <div className="p-3 rounded-xs bg-[#181c22] border border-[#d4af37]/20 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#e0c97a]">{label}</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={isReading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-xs bg-[#2c333b] text-[#ede4cf] border border-[#d4af37]/35 hover:bg-[#38404a] disabled:opacity-50"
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
              기본 삽화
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
        <div className="w-16 h-16 shrink-0 rounded-xs overflow-hidden border border-[#d4af37]/25 bg-[#f0e8d4]">
          <ArchivalPlateImage
            src={value}
            alt={label}
            className="w-full h-full border-none"
            emptyCaption="기본 삽화"
            fallbackNode={fallbackNode}
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[11px] text-[#9b968d] mb-1">또는 이미지 URL 입력</p>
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
  const currentSpread = spreads[activeSpread] ?? spreads[0];
  const [activeTab, setActiveTab] = useState<EditorSectionKey>(() =>
    getDefaultTabForSpread(currentSpread)
  );

  // Sync tab when user turns pages manually outside the editor
  useEffect(() => {
    if (activeSpread === 0) {
      setActiveTab('cover');
      return;
    }
    const stillMatches =
      pageMatchesTab(currentSpread?.leftPage ?? null, activeTab) ||
      pageMatchesTab(currentSpread?.rightPage ?? null, activeTab);
    if (!stillMatches) {
      setActiveTab(getDefaultTabForSpread(currentSpread));
    }
  }, [activeSpread, activeTab, currentSpread]);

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
      className="w-full lg:w-[440px] xl:w-[470px] shrink-0 bg-[#1a1e24] border-t lg:border-t-0 lg:border-l border-[#d4af37]/25 flex flex-col h-[560px] lg:h-[calc(100vh-64px)] lg:sticky lg:top-16"
    >
      {/* Editor Header */}
      <div className="px-4 py-3 border-b border-[#d4af37]/20 flex items-center justify-between gap-3 bg-[#14171c]">
        <div>
          <h2 className="text-sm font-semibold text-[#e6d5b2]">로컬 편집기</h2>
          <p className="text-[11px] text-[#9b968d]">{saveStatusText}</p>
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
      <div className="px-4 py-2.5 border-b border-[#d4af37]/15 bg-[#161a20] flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => exportCodexAsJson(data)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium rounded-xs bg-[#2c333b] text-[#ede4cf] border border-[#d4af37]/35 hover:bg-[#38404a]"
        >
          <Download className="w-3.5 h-3.5" />
          JSON 백업
        </button>

        <button
          type="button"
          onClick={() => jsonInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium rounded-xs bg-[#21252b] text-[#dfd4be] border border-[#d4af37]/25 hover:bg-[#2a2f37]"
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
              className="px-2.5 py-1 text-[11px] font-semibold rounded-xs bg-[#8d2424] text-white hover:bg-[#a62d2d]"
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
      <div className="px-3 py-2 border-b border-[#d4af37]/15 bg-[#171b21] flex flex-wrap gap-1">
        {EDITOR_TABS.map((tab) => {
          const active = tab.key === activeTab;
          const target = getChapterStartSpread(spreads, tab.targetId);
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setActiveTab(tab.key);
                onSelectSpread(target.spreadIndex);
              }}
              className={`px-2 py-1 text-[11px] font-medium rounded-xs transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[#2c333b] text-[#d4af37] border border-[#d4af37]/40'
                  : 'text-[#b5b0a6] hover:text-[#ede4cf] hover:bg-white/5 border border-transparent'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Scrollable Editor Form */}
      <div className="flex-1 overflow-y-auto codex-scroll p-4 space-y-4">
        {/* COVER & MAIN VIDEO LINK */}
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
                  className="w-full px-2.5 py-2 text-xs rounded-xs bg-[#14171c] border border-[#d4af37]/25 text-[#ede4cf]"
                >
                  <option value="vintage-burgundy">빈티지 버건디 가죽</option>
                  <option value="worn-olive-leather">낡은 올리브 브라운 가죽</option>
                  <option value="aged-leather">오래된 암갈색 가죽</option>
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
                  className="w-full px-2.5 py-2 text-xs rounded-xs bg-[#14171c] border border-[#d4af37]/25 text-[#ede4cf]"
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
              <FieldLabel>표지 부제</FieldLabel>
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

            <ImageSlotEditor
              label="표지 삽화 이미지 (비워두면 금박 판화 프레임 표시)"
              value={data.cover.thumbnailImage}
              onChange={(val) =>
                onUpdateData((prev) => ({
                  ...prev,
                  cover: { ...prev.cover, thumbnailImage: val },
                }))
              }
            />

            <div className="pt-3 border-t border-[#d4af37]/15 space-y-3">
              <p className="text-xs font-semibold text-[#e0c97a]">
                15면(마지막 장) 본편 애니메이션 링크
              </p>
              <div>
                <FieldLabel>본편 영상 URL (YouTube, Vimeo, MP4 또는 상영 페이지)</FieldLabel>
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
                <FieldLabel>바로가기 버튼 문구</FieldLabel>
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

        {/* 1면 TOC */}
        {activeTab === 'toc' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <FieldLabel>차례 제목</FieldLabel>
                <TextInput
                  value={data.innerTitle.tocTitle}
                  onChange={(val) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      innerTitle: { ...prev.innerTitle, tocTitle: val },
                    }))
                  }
                />
              </div>
              <div>
                <FieldLabel>뒷표지 연도</FieldLabel>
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

            <div className="pt-3 border-t border-[#d4af37]/15 space-y-2.5">
              <p className="text-xs font-semibold text-[#e0c97a]">목차 항목 편집</p>
              {data.innerTitle.chapters.map((ch, idx) => (
                <div
                  key={ch.chapterId}
                  className="p-2.5 rounded-xs bg-[#14171c] border border-[#d4af37]/15 space-y-2"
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

        {/* 2면 PREFACE */}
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
                  className="inline-flex items-center gap-1 text-[11px] text-[#e0c97a] hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  문단 추가
                </button>
              </div>
              {data.preface.paragraphs.map((para, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-[#9b968d]">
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

        {/* 3면 SYNOPSIS */}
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
                <FieldLabel>시놉시스 문단</FieldLabel>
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
                  className="inline-flex items-center gap-1 text-[11px] text-[#e0c97a] hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  문단 추가
                </button>
              </div>
              {data.synopsisSection.paragraphs.map((para, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-[#9b968d]">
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
                    rows={4}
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

        {/* 4면 INTENT */}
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
                  className="inline-flex items-center gap-1 text-[11px] text-[#e0c97a] hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  문단 추가
                </button>
              </div>
              {data.intentSection.paragraphs.map((para, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-[#9b968d]">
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
                    rows={4}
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

        {/* 5~8면 CHARACTERS */}
        {activeTab === 'characters' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#e0c97a]">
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
                          roleLabel: '등장인물',
                          role: '인물 역할',
                          paragraphs: ['인물 설명을 입력하세요.'],
                          portraitImage: '',
                        },
                      ],
                    },
                  }))
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-xs bg-[#2c333b] text-[#ede4cf] border border-[#d4af37]/35"
              >
                <Plus className="w-3.5 h-3.5" />
                인물 추가
              </button>
            </div>

            <div className="space-y-4">
              {data.charactersSection.items.map((char, idx) => (
                <div
                  key={char.id}
                  className="p-3 rounded-xs bg-[#14171c] border border-[#d4af37]/20 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#e0c97a]">
                      {idx + 5}면 · {char.name}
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
                    label="인물 삽화 이미지"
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
                      <FieldLabel>호칭 표기</FieldLabel>
                      <TextInput
                        value={char.roleLabel}
                        onChange={(val) =>
                          onUpdateData((prev) => {
                            const items = [...prev.charactersSection.items];
                            items[idx] = { ...char, roleLabel: val };
                            return {
                              ...prev,
                              charactersSection: { ...prev.charactersSection, items },
                            };
                          })
                        }
                      />
                    </div>
                    <div>
                      <FieldLabel>역할 설명</FieldLabel>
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
                    <FieldLabel>인물 설명 (빈 줄로 문단 구분)</FieldLabel>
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

        {/* 9~11면 TIMELINE */}
        {activeTab === 'timeline' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#e0c97a]">
                제작연보 ({data.timelineSection.entries.length}개 기록)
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
                          image: '',
                          defaultIllustrationKey: 'seed',
                        },
                      ],
                    },
                  }))
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-xs bg-[#2c333b] text-[#ede4cf] border border-[#d4af37]/35"
              >
                <Plus className="w-3.5 h-3.5" />
                기록 추가
              </button>
            </div>

            <div className="space-y-3">
              {data.timelineSection.entries.map((entry, idx) => {
                const fallbackKey =
                  entry.defaultIllustrationKey ??
                  TIMELINE_KEYS[idx % TIMELINE_KEYS.length];

                return (
                  <div
                    key={entry.id}
                    className="p-3 rounded-xs bg-[#14171c] border border-[#d4af37]/20 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#e0c97a]">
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
                                entries: prev.timelineSection.entries.filter(
                                  (t) => t.id !== entry.id
                                ),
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
                      label={`기록 ${idx + 1} 삽화 / 작업 이미지`}
                      value={entry.image}
                      fallbackNode={
                        <TimelineWoodcutIllustration
                          kind={fallbackKey}
                          className="w-full h-full"
                        />
                      }
                      onChange={(val) =>
                        onUpdateData((prev) => {
                          const entries = [...prev.timelineSection.entries];
                          entries[idx] = { ...entry, image: val };
                          return {
                            ...prev,
                            timelineSection: { ...prev.timelineSection, entries },
                          };
                        })
                      }
                    />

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
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 12~15면 STILL CUTS + FINALE VIDEO LINK */}
        {activeTab === 'stillCuts' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#e0c97a]">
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
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-xs bg-[#2c333b] text-[#ede4cf] border border-[#d4af37]/35"
              >
                <Plus className="w-3.5 h-3.5" />
                장면 추가
              </button>
            </div>

            <div className="space-y-4">
              {data.stillCutsSection.items.map((still, idx) => (
                <div
                  key={still.id}
                  className="p-3 rounded-xs bg-[#14171c] border border-[#d4af37]/20 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#e0c97a]">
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

            <div className="pt-3 border-t border-[#d4af37]/15 space-y-3">
              <div>
                <FieldLabel>15면(마지막 장) 맺음 문장</FieldLabel>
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

              <div>
                <FieldLabel>15면 본편 애니메이션 링크 URL</FieldLabel>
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
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
