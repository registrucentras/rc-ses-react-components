import { getDuplicateKey } from './files'

interface SplitIncomingFilesOptions {
  incoming: File[]
  existing: File[]
  maxFiles?: number
}

interface SplitIncomingFilesResult {
  /** Files to append to the form value, in the order they were selected. */
  toAdd: File[]
  /** Files already in the list (same name and size), or repeated within this selection. */
  duplicates: File[]
  /** Files that did not fit into the remaining `maxFiles` slots. */
  overflow: File[]
}

/**
 * Decides what happens to newly selected files. The limit is counted across every
 * upload, not per selection: when more files are chosen than fit, the first ones
 * that fit are added and the rest are returned as overflow.
 */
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
