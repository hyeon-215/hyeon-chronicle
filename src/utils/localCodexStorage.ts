import { DEFAULT_CODEX_DATA } from '../data/defaultCodex';
import { CodexBookData, CoverBindingTone, TimelineEntry } from '../types/codex';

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

function isLegacySampleImage(url?: string): boolean {
  if (!url) return true;
  return OLD_STARCLOCK_ASSETS.some((prefix) => url.includes(prefix));
}

function normalizeCoverTone(tone?: string): CoverBindingTone {
  if (tone === 'aged-leather' || tone === 'forest-green' || tone === 'worn-olive-leather') {
    return tone;
  }
  return 'worn-olive-leather';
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
 * Upgrade v1/v2/v3 -> v4 (19th-Century Worn Leather Edition):
 * Preserves user-uploaded images, custom text edits, and video URL
 * while migrating cover tone, timeline image fields, and 4-person colophon credits.
 */
function migrateFromPreviousVersion(
  oldData: Partial<CodexBookData> & Record<string, unknown>
): CodexBookData {
  const next = structuredClone(DEFAULT_CODEX_DATA);

  // Preserve custom external video URL if user set one
  const oldVideo = oldData.meta?.externalVideoUrl;
  if (oldVideo && oldVideo !== 'https://vimeo.com/') {
    next.meta.externalVideoUrl = oldVideo;
  }
  if (oldData.meta?.externalVideoButtonLabel) {
    next.meta.externalVideoButtonLabel = oldData.meta.externalVideoButtonLabel;
  }
  if (oldData.meta?.title) {
    next.meta.title = oldData.meta.title;
    next.meta.headerBrand = oldData.meta.headerBrand || oldData.meta.title;
  }
  if (oldData.meta?.coverSubtitle) {
    next.meta.coverSubtitle = oldData.meta.coverSubtitle;
  }
  if (oldData.meta?.year) {
    next.meta.year = oldData.meta.year;
  }
  if (oldData.meta?.studioImprint) {
    next.meta.studioImprint = oldData.meta.studioImprint;
  }

  // Upgrade default v3 'forest-green' / 'slate-green' to new signature 'worn-olive-leather' unless aged-leather was chosen
  if (oldData.meta?.coverTone === 'aged-leather') {
    next.meta.coverTone = 'aged-leather';
  }

  // Preserve custom cover thumbnail if uploaded
  const oldCoverImg = oldData.cover?.thumbnailImage;
  if (oldCoverImg && !isLegacySampleImage(oldCoverImg)) {
    next.cover.thumbnailImage = oldCoverImg;
  }

  // Preserve custom character portraits
  const oldChars = (
    oldData.charactersSection as
      | { items?: Array<{ name?: string; portraitImage?: string }> }
      | undefined
  )?.items;
  if (Array.isArray(oldChars)) {
    next.charactersSection.items = next.charactersSection.items.map((char) => {
      const matched = oldChars.find(
        (c) => c.name && (c.name.includes(char.name) || char.name.includes(c.name))
      );
      if (matched?.portraitImage && !isLegacySampleImage(matched.portraitImage)) {
        return { ...char, portraitImage: matched.portraitImage };
      }
      return char;
    });
  }

  // Preserve timeline text & images (migrating legacy thumbnailImage -> image)
  const oldEntries = (
    oldData.timelineSection as
      | {
          entries?: Array<{
            id?: string;
            recordLabel?: string;
            subtitle?: string;
            description?: string;
            image?: string;
            thumbnailImage?: string;
          }>;
        }
      | undefined
  )?.entries;
  if (Array.isArray(oldEntries) && oldEntries.length > 0) {
    next.timelineSection.entries = next.timelineSection.entries.map((defEntry, idx) => {
      const prev = oldEntries[idx];
      if (!prev) return defEntry;
      const candidateImg = prev.image || prev.thumbnailImage || '';
      return {
        ...defEntry,
        recordLabel: prev.recordLabel || defEntry.recordLabel,
        subtitle: prev.subtitle || defEntry.subtitle,
        description: prev.description || defEntry.description,
        image: candidateImg && !isLegacySampleImage(candidateImg) ? candidateImg : '',
      };
    });
  }

  // Preserve custom still-cut images
  const oldStills = (
    oldData.stillCutsSection as { items?: Array<{ image?: string }> } | undefined
  )?.items;
  if (Array.isArray(oldStills)) {
    next.stillCutsSection.items = next.stillCutsSection.items.map((still, idx) => {
      const candidate = oldStills[idx]?.image;
      if (candidate && !isLegacySampleImage(candidate)) {
        return { ...still, image: candidate };
      }
      return still;
    });
  }

  // Preserve colophon closing line if edited, and migrate up to 4 custom credits if provided
  const oldColophon = oldData.colophonSection as
    | {
        closingLine?: string;
        credits?: Array<{ id: string; role: string; name: string }>;
        productionCrew?: Array<{ role: string; name: string }>;
        voiceCast?: Array<{ role: string; name: string }>;
      }
    | undefined;
  if (oldColophon?.closingLine) {
    next.colophonSection.closingLine = oldColophon.closingLine;
  }
  if (Array.isArray(oldColophon?.credits) && oldColophon.credits.length === 4) {
    next.colophonSection.credits = oldColophon.credits;
  }

  return next;
}

export async function saveCodexToLocal(data: CodexBookData): Promise<void> {
  const payload: CodexBookData = {
    ...data,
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
    if (Number.isNaN(parsed) || parsed < 0 || parsed > 30) return 0;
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
  const merged = (parsed.version ?? 1) < DEFAULT_CODEX_DATA.version
    ? migrateFromPreviousVersion(parsed as Partial<CodexBookData> & Record<string, unknown>)
    : mergeWithDefault(parsed);
  await saveCodexToLocal(merged);
  return merged;
}

function mergeWithDefault(partial: Partial<CodexBookData>): CodexBookData {
  const mergedTimeline: TimelineEntry[] = (
    partial.timelineSection?.entries ?? DEFAULT_CODEX_DATA.timelineSection.entries
  ).map((entry, idx) => {
    const legacyThumb = (entry as unknown as { thumbnailImage?: string }).thumbnailImage;
    const def = DEFAULT_CODEX_DATA.timelineSection.entries[idx];
    return {
      ...def,
      ...entry,
      image: entry.image ?? legacyThumb ?? '',
      defaultIllustrationKey: entry.defaultIllustrationKey ?? def?.defaultIllustrationKey,
    };
  });

  const rawCredits = partial.colophonSection?.credits;
  const fixedCredits = Array.from({ length: 4 }, (_, i) => {
    const def = DEFAULT_CODEX_DATA.colophonSection.credits[i];
    const item = rawCredits?.[i];
    return item ? { ...def, ...item } : def;
  });

  return {
    ...DEFAULT_CODEX_DATA,
    ...partial,
    meta: {
      ...DEFAULT_CODEX_DATA.meta,
      ...(partial.meta ?? {}),
      coverTone: normalizeCoverTone(partial.meta?.coverTone),
    },
    cover: { ...DEFAULT_CODEX_DATA.cover, ...(partial.cover ?? {}) },
    innerTitle: {
      ...DEFAULT_CODEX_DATA.innerTitle,
      ...(partial.innerTitle ?? {}),
      chapters: partial.innerTitle?.chapters ?? DEFAULT_CODEX_DATA.innerTitle.chapters,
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
        (char, idx) => ({
          ...DEFAULT_CODEX_DATA.charactersSection.items[idx],
          ...char,
          defaultIllustrationKey:
            char.defaultIllustrationKey ??
            DEFAULT_CODEX_DATA.charactersSection.items[idx]?.defaultIllustrationKey,
        })
      ),
    },
    timelineSection: {
      ...DEFAULT_CODEX_DATA.timelineSection,
      ...(partial.timelineSection ?? {}),
      entries: mergedTimeline,
    },
    stillCutsSection: {
      ...DEFAULT_CODEX_DATA.stillCutsSection,
      ...(partial.stillCutsSection ?? {}),
      items: partial.stillCutsSection?.items ?? DEFAULT_CODEX_DATA.stillCutsSection.items,
    },
    colophonSection: {
      ...DEFAULT_CODEX_DATA.colophonSection,
      ...(partial.colophonSection ?? {}),
      credits: fixedCredits,
    },
  };
}
