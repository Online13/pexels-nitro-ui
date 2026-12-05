const capacity = 150;

interface Entry {
  bytes: Promise<ArrayBuffer>;
  ready: boolean;
}

const entries = new Map<string, Entry>();

export function loadImageBytes(url: string): Promise<ArrayBuffer> {
  const cached = entries.get(url);
  if (cached) {
    entries.delete(url);
    entries.set(url, cached);
    return cached.bytes.then((bytes) => bytes.slice(0));
  }

  const entry: Entry = { bytes: download(url), ready: false };
  entries.set(url, entry);
  entry.bytes.then(
    () => {
      entry.ready = true;
    },
    () => {
      if (entries.get(url) === entry) entries.delete(url);
    },
  );
  evict();
  return entry.bytes.then((bytes) => bytes.slice(0));
}

export function preloadImages(urls: readonly string[]): void {
  for (const url of urls) {
    loadImageBytes(url).catch(() => undefined);
  }
}

export function isImageReady(url: string): boolean {
  return entries.get(url)?.ready ?? false;
}

async function download(url: string): Promise<ArrayBuffer> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Image request failed: ${response.status}`);
  }
  return response.arrayBuffer();
}

function evict(): void {
  for (const url of entries.keys()) {
    if (entries.size <= capacity) break;
    entries.delete(url);
  }
}
