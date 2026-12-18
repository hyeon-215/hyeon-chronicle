import { DEFAULT_CODEX_DATA } from '../data/defaultCodex';
import { CodexBookData, TimelineEntry } from '../types/codex';

const DB_NAME = 'antique_codex_local_db';
const DB_VERSION = 1;
const STORE_NAME = 'codex_store';
const RECORD_KEY = 'primary_codex_v1';
const LAST_SPREAD_KEY = 'antique_codex_last_spread';

const OLD_STARCLOCK_ASSETS = [
  'cover_emblem_medallion_',
  'character_aria_portrait_',
  'character_thorne_portrait_',
  'still_observatory_night_',
  'still_library_alchemy_',
];

function isUnusableStoredImage(url?: string): boolean {
  if (!url || !url.trim()) return true;
  if (url.startsWith('blob:')) return true;
  return OLD_STARCLOCK_ASSETS.some((prefix) => url.includes(prefix));
}

function openCodexDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB is unavailable in this environment.'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open IndexedDB.'));
  });
}

export async function loadCodexFromLocal(): Promise<CodexBookData> {
  try {
    const db = await openCodexDB();
    return await new Promise<CodexBookData>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(RECORD_KEY);
      req.onsuccess = () => {
        if (req.result && typeof req.result === 'object') {
          const stored = req.result as Partial<CodexBookData> & Record<string, unknown>;
          if ((stored.version ?? 1) < DEFAULT_CODEX_DATA.version) {
            resolve(migrateFromPreviousVersion(stored));
          } else {
            resolve(mergeWithDefault(stored));
          }
        } else {
          resolve(DEFAULT_CODEX_DATA);
        }
      };
      req.onerror = () => resolve(DEFAULT_CODEX_DATA);
    });
  } catch {
    try {
      const fallback = window.localStorage.getItem(RECORD_KEY);
      if (fallback) {
        const parsed = JSON.parse(fallback) as Partial<CodexBookData> & Record<string, unknown>;
        if ((parsed.version ?? 1) < DEFAULT_CODEX_DATA.version) {
          return migrateFromPreviousVersion(parsed);
        }
        return mergeWithDefault(parsed);
      }
    } catch {
      // Ignore fallback error
    }
    return DEFAULT_CODEX_DATA;
  }
}

/**
 * Upgrade stored v1–v10 codex data cleanly to v11 (15-page edition with bundled static /images/... assets, YouTube URL, and updated imprint/closing text):
 * - Adopts vintage burgundy leather cover, Piper/Johannes/Finn/Theo character order, and bundled /images/... assets
 * - Rejects empty strings, legacy starclock paths, and temporary blob: URLs so bundled static images always load
 * - Preserves non-empty externalVideoUrl and falls back to the published YouTube URL when stale/empty
 */
function migrateFromPreviousVersion(
  oldData: Partial<CodexBookData> & Record<string, unknown>
): CodexBookData {
  const next = structuredClone(DEFAULT_CODEX_DATA);

  const oldVideo = oldData.meta?.externalVideoUrl?.trim();
  if (oldVideo && oldVideo !== 'https://vimeo.com/') {
    next.meta.externalVideoUrl = oldVideo;
  }
  if (oldData.meta?.externalVideoButtonLabel) {
    next.meta.externalVideoButtonLabel = oldData.meta.externalVideoButtonLabel;
  }

  const oldCoverImg = oldData.cover?.thumbnailImage;
  if (oldCoverImg && !isUnusableStoredImage(oldCoverImg)) {
    next.cover.thumbnailImage = oldCoverImg;
  }

  const oldChars = (
    oldData.charactersSection as
      | { items?: Array<{ name?: string; portraitImage?: string }> }
      | undefined
  )?.items;
  if (Array.isArray(oldChars)) {
    next.charactersSection.items = next.charactersSection.items.map((char) => {
      if (char.portraitImage) return char;
      const matched = oldChars.find(
        (c) => c.name && (c.name.includes(char.name) || char.name.includes(c.name))
      );
      if (matched?.portraitImage && !isUnusableStoredImage(matched.portraitImage)) {
        return { ...char, portraitImage: matched.portraitImage };
      }
      return char;
    });
  }

  const oldTimeline = (
    oldData.timelineSection as
      | {
          entries?: Array<{
            id?: string;
            image?: string;
            thumbnailImage?: string;
          }>;
        }
      | undefined
  )?.entries;
  if (Array.isArray(oldTimeline)) {
    next.timelineSection.entries = next.timelineSection.entries.map((entry, idx) => {
      if (entry.image) return entry;
      const oldEntry = oldTimeline.find((t) => t.id === entry.id) ?? oldTimeline[idx];
      const candidate = oldEntry?.image || oldEntry?.thumbnailImage || '';
      if (candidate && !isUnusableStoredImage(candidate)) {
        return { ...entry, image: candidate };
      }
      return entry;
    });
  }

  const oldStills = (
    oldData.stillCutsSection as { items?: Array<{ image?: string }> } | undefined
  )?.items;
  if (Array.isArray(oldStills)) {
    next.stillCutsSection.items = next.stillCutsSection.items.map((still, idx) => {
      if (still.image) return still;
      const candidate = oldStills[idx]?.image;
      if (candidate && !isUnusableStoredImage(candidate)) {
        return { ...still, image: candidate };
      }
      return still;
    });
  }

  return next;
}

export async function saveCodexToLocal(data: CodexBookData): Promise<void> {
  const payload: CodexBookData = {
    ...data,
    version: DEFAULT_CODEX_DATA.version,
    updatedAt: new Date().toISOString(),
  };

  try {
    const db = await openCodexDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(payload, RECORD_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error ?? new Error('IndexedDB write failed'));
    });
  } catch {
    window.localStorage.setItem(RECORD_KEY, JSON.stringify(payload));
  }
}

export async function resetCodexLocal(): Promise<CodexBookData> {
  const fresh: CodexBookData = {
    ...structuredClone(DEFAULT_CODEX_DATA),
    updatedAt: new Date().toISOString(),
  };
  await saveCodexToLocal(fresh);
  return fresh;
}

export function loadLastSpreadIndex(): number {
  try {
    const raw = window.localStorage.getItem(LAST_SPREAD_KEY);
    if (!raw) return 0;
    const parsed = Number.parseInt(raw, 10);
    if (Number.isNaN(parsed) || parsed < 0 || parsed > 20) return 0;
    return parsed;
  } catch {
    return 0;
  }
}

export function saveLastSpreadIndex(index: number): void {
  try {
    window.localStorage.setItem(LAST_SPREAD_KEY, String(index));
  } catch {
    // Ignore storage error
  }
}

export function readImageFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('이미지 파일(JPG, PNG, WebP 등)만 업로드할 수 있습니다.'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('이미지 파일을 읽는 중 오류가 발생했습니다.'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        reject(new Error('이미지 데이터를 불러올 수 없습니다.'));
        return;
      }

      if (file.size <= 1_500_000 || file.type === 'image/svg+xml') {
        resolve(result);
        return;
      }

      const img = new Image();
      img.onload = () => {
        const maxDim = 2000;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/webp', 0.9);
        resolve(compressed || result);
      };
      img.onerror = () => resolve(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export function exportCodexAsJson(data: CodexBookData): void {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const safeName = (data.meta.title || 'hamelin-codex')
    .toLowerCase()
    .replace(/[^a-z0-9가-힣-_]+/g, '-')
    .replace(/^-+|-+$/g, '');
  anchor.href = url;
  anchor.download = `${safeName || 'hamelin-codex'}.codex.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export async function importCodexFromJsonFile(file: File): Promise<CodexBookData> {
  const text = await file.text();
  const parsed = JSON.parse(text) as Partial<CodexBookData>;
  if (!parsed || typeof parsed !== 'object' || !parsed.meta || !parsed.cover) {
    throw new Error('올바른 고서 도록 JSON 파일 형식이 아닙니다.');
  }
  const merged = mergeWithDefault(parsed);
  await saveCodexToLocal(merged);
  return merged;
}

function mergeWithDefault(partial: Partial<CodexBookData>): CodexBookData {
  const rawChapters = partial.innerTitle?.chapters ?? DEFAULT_CODEX_DATA.innerTitle.chapters;
  const filteredChapters = rawChapters
    .filter((c) => (c.chapterId as string) !== 'VII')
    .map((c, idx) => ({
      ...DEFAULT_CODEX_DATA.innerTitle.chapters[idx],
      ...c,
    }));

  const rawEntries = (partial.timelineSection?.entries ??
    DEFAULT_CODEX_DATA.timelineSection.entries) as Array<
    Partial<TimelineEntry> & { thumbnailImage?: string }
  >;

  const normalizedEntries: TimelineEntry[] = rawEntries.map((e, idx) => {
    const def = DEFAULT_CODEX_DATA.timelineSection.entries[idx];
    const candidateImage = e.image || e.thumbnailImage || '';
    const resolvedImage = !isUnusableStoredImage(candidateImage)
      ? candidateImage
      : (def?.image ?? '');
    return {
      id: e.id ?? def?.id ?? `tl-${idx + 1}`,
      recordLabel: e.recordLabel ?? def?.recordLabel ?? '',
      subtitle: e.subtitle ?? def?.subtitle ?? '',
      description: e.description ?? def?.description ?? '',
      image: resolvedImage,
      defaultIllustrationKey:
        e.defaultIllustrationKey ?? def?.defaultIllustrationKey ?? 'seed',
    };
  });

  const rawCoverTone = partial.meta?.coverTone as string | undefined;
  const normalizedCoverTone =
    !rawCoverTone || rawCoverTone === 'navy-charcoal'
      ? DEFAULT_CODEX_DATA.meta.coverTone
      : (rawCoverTone as CodexBookData['meta']['coverTone']);

  const rawCoverThumb = partial.cover?.thumbnailImage;
  const resolvedCoverThumb = !isUnusableStoredImage(rawCoverThumb)
    ? (rawCoverThumb as string)
    : DEFAULT_CODEX_DATA.cover.thumbnailImage;

  const rawStillItems = partial.stillCutsSection?.items ?? DEFAULT_CODEX_DATA.stillCutsSection.items;
  const normalizedStills = rawStillItems.map((still, idx) => {
    const def = DEFAULT_CODEX_DATA.stillCutsSection.items[idx];
    const resolvedImage = !isUnusableStoredImage(still.image)
      ? still.image
      : (def?.image ?? '');
    return {
      ...def,
      ...still,
      image: resolvedImage,
    };
  });

  const rawVideoUrl = partial.meta?.externalVideoUrl?.trim();
  const resolvedVideoUrl =
    rawVideoUrl && rawVideoUrl !== 'https://vimeo.com/'
      ? rawVideoUrl
      : DEFAULT_CODEX_DATA.meta.externalVideoUrl;

  const rawBottomMark = partial.cover?.bottomMark?.trim();
  const resolvedBottomMark =
    rawBottomMark && rawBottomMark !== '2026'
      ? rawBottomMark
      : DEFAULT_CODEX_DATA.cover.bottomMark;

  const rawClosingLine = partial.stillCutsSection?.closingLine?.trim();
  const STALE_CLOSING_LINES = new Set([
    '그리고 이야기는 아직 끝나지 않았습니다.',
    '그리고 아직 이야기는 끝나지 않았습니다.',
  ]);
  const resolvedClosingLine =
    rawClosingLine && !STALE_CLOSING_LINES.has(rawClosingLine)
      ? rawClosingLine
      : DEFAULT_CODEX_DATA.stillCutsSection.closingLine;

  return {
    ...DEFAULT_CODEX_DATA,
    ...partial,
    version: DEFAULT_CODEX_DATA.version,
    meta: {
      ...DEFAULT_CODEX_DATA.meta,
      ...(partial.meta ?? {}),
      externalVideoUrl: resolvedVideoUrl,
      coverTone: normalizedCoverTone,
    },
    cover: {
      ...DEFAULT_CODEX_DATA.cover,
      ...(partial.cover ?? {}),
      thumbnailImage: resolvedCoverThumb,
      bottomMark: resolvedBottomMark,
    },
    innerTitle: {
      ...DEFAULT_CODEX_DATA.innerTitle,
      ...(partial.innerTitle ?? {}),
      chapters:
        filteredChapters.length > 0
          ? filteredChapters
          : DEFAULT_CODEX_DATA.innerTitle.chapters,
    },
    preface: {
      ...DEFAULT_CODEX_DATA.preface,
      ...(partial.preface ?? {}),
      paragraphs: partial.preface?.paragraphs ?? DEFAULT_CODEX_DATA.preface.paragraphs,
    },
    synopsisSection: {
      ...DEFAULT_CODEX_DATA.synopsisSection,
      ...(partial.synopsisSection ?? {}),
      paragraphs:
        partial.synopsisSection?.paragraphs ?? DEFAULT_CODEX_DATA.synopsisSection.paragraphs,
    },
    intentSection: {
      ...DEFAULT_CODEX_DATA.intentSection,
      ...(partial.intentSection ?? {}),
      paragraphs:
        partial.intentSection?.paragraphs ?? DEFAULT_CODEX_DATA.intentSection.paragraphs,
    },
    charactersSection: {
      ...DEFAULT_CODEX_DATA.charactersSection,
      ...(partial.charactersSection ?? {}),
      items: (partial.charactersSection?.items ?? DEFAULT_CODEX_DATA.charactersSection.items).map(
        (c, idx) => {
          const def = DEFAULT_CODEX_DATA.charactersSection.items[idx];
          const legacyChar = c as unknown as {
            roleLabel?: string;
            englishSubtitle?: string;
          };
          const resolvedPortrait = !isUnusableStoredImage(c.portraitImage)
            ? c.portraitImage
            : (def?.portraitImage ?? '');
          return {
            ...def,
            ...c,
            portraitImage: resolvedPortrait,
            roleLabel: legacyChar.roleLabel ?? def?.roleLabel ?? '',
          };
        }
      ),
    },
    timelineSection: {
      ...DEFAULT_CODEX_DATA.timelineSection,
      ...(partial.timelineSection ?? {}),
      entries: normalizedEntries,
    },
    stillCutsSection: {
      ...DEFAULT_CODEX_DATA.stillCutsSection,
      ...(partial.stillCutsSection ?? {}),
      items: normalizedStills,
      closingLine: resolvedClosingLine,
    },
  };
}
