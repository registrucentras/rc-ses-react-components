import { getDuplicateKey } from './files'

interface SplitIncomingFilesOptions {
  incoming: File[]
  existing: File[]
  maxFiles?: number
}

interface SplitIncomingFilesResult {
  toAdd: File[]
  /** Files already in the list (same name and size), or repeated within this selection. */
  duplicates: File[]
  /** Files that did not fit into the remaining `maxFiles` slots. */
  overflow: File[]
}

/** `maxFiles` counts across all uploads: files beyond the free slots become overflow. */
export default function splitIncomingFiles({
  incoming,
  existing,
  maxFiles,
}: SplitIncomingFilesOptions): SplitIncomingFilesResult {
  const seen = new Set(existing.map(getDuplicateKey))
  const unique: File[] = []
  const duplicates: File[] = []

  incoming.forEach((file) => {
    const key = getDuplicateKey(file)
    if (seen.has(key)) {
      duplicates.push(file)
    } else {
      seen.add(key)
      unique.push(file)
    }
  })

  if (!maxFiles) {
    return { toAdd: unique, duplicates, overflow: [] }
  }

  const freeSlots = Math.max(0, maxFiles - existing.length)
  return {
    toAdd: unique.slice(0, freeSlots),
    duplicates,
    overflow: unique.slice(freeSlots),
  }
}
