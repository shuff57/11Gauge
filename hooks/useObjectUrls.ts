import { useLayoutEffect, useRef, useState } from 'react';

/** Keep one preview per selected file, including when another image is cropped. */
export function useObjectUrls(files: readonly File[]) {
  const owned = useRef(new Map<File, string>());
  const [urls, setUrls] = useState<string[]>([]);

  useLayoutEffect(() => {
    const entries = owned.current;
    return () => {
      entries.forEach(url => URL.revokeObjectURL(url));
      entries.clear();
    };
  }, []);

  useLayoutEffect(() => {
    const entries = owned.current;
    const selected = new Set(files);
    for (const [file, url] of entries) {
      if (!selected.has(file)) {
        URL.revokeObjectURL(url);
        entries.delete(file);
      }
    }
    // Allocate only for committed selections. React can replay state updaters.
    const next = files.map(file => {
      const existing = entries.get(file);
      if (existing) return existing;
      const url = URL.createObjectURL(file);
      entries.set(file, url);
      return url;
    });
    setUrls(next);
  }, [files]);

  return urls;
}
