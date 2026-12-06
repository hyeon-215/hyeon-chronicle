/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PencilLine, Check } from 'lucide-react';
import { DEFAULT_CODEX_DATA } from './data/defaultCodex';
import { CodexBookData } from './types/codex';
import { buildBookSpreads, getChapterStartSpread } from './utils/bookPagination';
import {
  loadCodexFromLocal,
  loadLastSpreadIndex,
  resetCodexLocal,
  saveCodexToLocal,
  saveLastSpreadIndex,
} from './utils/localCodexStorage';
import { FlipbookViewer } from './components/FlipbookViewer';
import { CodexEditorDrawer } from './components/CodexEditorDrawer';

export default function App() {
  const [codexData, setCodexData] = useState<CodexBookData>(DEFAULT_CODEX_DATA);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeSpread, setActiveSpread] = useState<number>(() => loadLastSpreadIndex());
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [saveStatusText, setSaveStatusText] = useState('로컬 저장소 준비됨');

  const saveTimerRef = useRef<number | null>(null);

  const spreads = useMemo(() => buildBookSpreads(codexData), [codexData]);

  useEffect(() => {
    let mounted = true;
    loadCodexFromLocal().then((loaded) => {
      if (!mounted) return;
      setCodexData(loaded);
      setIsLoaded(true);
      setSaveStatusText('로컬 저장소 동기화 완료');
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    document.title = codexData.meta.title || '하멜른 너머의 연대기';
  }, [codexData.meta.title]);

  const scheduleLocalSave = useCallback((next: CodexBookData) => {
    setSaveStatusText('로컬에 저장 중...');
    if (saveTimerRef.current) {
      window.clearTimeout(saveTimerRef.current);
    }
    saveTimerRef.current = window.setTimeout(async () => {
      try {
        await saveCodexToLocal(next);
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const ss = String(now.getSeconds()).padStart(2, '0');
        setSaveStatusText(`로컬 자동 저장됨 (${hh}:${mm}:${ss})`);
      } catch {
        setSaveStatusText('로컬 저장 중 오류가 발생했습니다');
      }
    }, 280);
  }, []);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  const handleUpdateData = useCallback(
    (updater: (prev: CodexBookData) => CodexBookData) => {
      setCodexData((prev) => {
        const next = updater(prev);
        scheduleLocalSave(next);
        return next;
      });
    },
    [scheduleLocalSave]
  );

  const handleReplaceData = useCallback(
    (nextData: CodexBookData) => {
      setCodexData(nextData);
      scheduleLocalSave(nextData);
    },
    [scheduleLocalSave]
  );

  const handleResetToDefault = useCallback(async () => {
    const fresh = await resetCodexLocal();
    setCodexData(fresh);
    setSaveStatusText('초기 원고로 복원되었습니다');
  }, []);

  const handleChangeSpread = useCallback(
    (nextSpread: number) => {
      const clamped = Math.max(0, Math.min(spreads.length - 1, nextSpread));
      setActiveSpread(clamped);
      saveLastSpreadIndex(clamped);
    },
    [spreads.length]
  );

  const handleOpenEditorForVideo = useCallback(() => {
    setIsEditorOpen(true);
    const colophonTarget = getChapterStartSpread(spreads, 'VII');
    handleChangeSpread(colophonTarget.spreadIndex);
  }, [handleChangeSpread, spreads]);

  const currentChapterId = spreads[activeSpread]?.chapterId ?? 'COVER';

  const headerChapterLinks = useMemo(
    () => [
      { label: '목차', chapterId: 'TOC' as const },
      { label: 'I. 책머리에', chapterId: 'I' as const },
      { label: 'II. 시놉시스', chapterId: 'II' as const },
      { label: 'IV. 인물들', chapterId: 'IV' as const },
      { label: 'VII. 판권 · 영상', chapterId: 'VII' as const },
    ],
    []
  );

  return (
    <div className="min-h-screen flex flex-col study-desk-surface text-[#ede4cf]">
      {/* Restrained 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 h-16 px-4 sm:px-8 border-b border-[#c4a66a]/20 bg-[#14120f]/95 backdrop-blur-sm flex items-center justify-between gap-8">
        {/* Zone 1: Single text element book title */}
        <button
          type="button"
          onClick={() => handleChangeSpread(0)}
          className="text-base sm:text-lg font-semibold tracking-wide text-[#dec89b] hover:text-[#ede4cf] transition-colors whitespace-nowrap shrink-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a66a]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {codexData.meta.headerBrand}
        </button>

        {/* Zone 2: Concise single-line chapter shortcuts */}
        <nav
          aria-label="주요 장 바로가기"
          className="hidden md:flex items-center gap-6 text-sm text-[#c2b59f]"
        >
          {headerChapterLinks.map((link) => {
            const target = getChapterStartSpread(spreads, link.chapterId);
            const isCurrent = currentChapterId === link.chapterId;
            return (
              <button
                key={link.chapterId}
                type="button"
                onClick={() => handleChangeSpread(target.spreadIndex)}
                className={`whitespace-nowrap shrink-0 pb-0.5 border-b transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a66a] ${
                  isCurrent
                    ? 'text-[#e8dcc2] border-[#c4a66a]'
                    : 'border-transparent hover:text-[#ede4cf] hover:border-[#c4a66a]/40'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setIsEditorOpen((open) => !open)}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xs border transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a66a] ${
              isEditorOpen
                ? 'bg-[#d7c294] text-[#14120f] border-[#d7c294] hover:bg-[#e3d2ab]'
                : 'bg-[#2e2a1e] text-[#ede4cf] border-[#c4a66a]/35 hover:bg-[#3a3526]'
            }`}
          >
            {isEditorOpen ? (
              <>
                <Check className="w-3.5 h-3.5" />
                편집 완료
              </>
            ) : (
              <>
                <PencilLine className="w-3.5 h-3.5" />
                편집 모드
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col lg:flex-row min-h-0">
        <div className="flex-1 flex flex-col min-w-0 min-h-0">
          {!isLoaded ? (
            <div className="flex-1 flex items-center justify-center py-20 text-sm text-[#b8ab95]">
              책을 펼치는 중입니다...
            </div>
          ) : (
            <FlipbookViewer
              data={codexData}
              spreads={spreads}
              activeSpread={activeSpread}
              onChangeSpread={handleChangeSpread}
              onOpenEditorForVideo={handleOpenEditorForVideo}
              isEditorOpen={isEditorOpen}
            />
          )}
        </div>

        {isEditorOpen && (
          <CodexEditorDrawer
            data={codexData}
            spreads={spreads}
            activeSpread={activeSpread}
            saveStatusText={saveStatusText}
            onUpdateData={handleUpdateData}
            onReplaceData={handleReplaceData}
            onResetToDefault={handleResetToDefault}
            onSelectSpread={handleChangeSpread}
            onClose={() => setIsEditorOpen(false)}
          />
        )}
      </main>
    </div>
  );
}
