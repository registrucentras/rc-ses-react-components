import type { Accept } from 'react-dropzone'

/** Identity used to recognise the same file: duplicates are matched by name and size. */
export const getDuplicateKey = (file: File): string => `${file.name}|${file.size}`

/** Stable React key and focus-target key for a file row. */
export const getFileKey = (file: File): string =>
  `${file.name}|${file.size}|${file.lastModified}`

const MIME_LABELS: Record<string, string> = {
  'application/pdf': 'PDF',
  'image/jpeg': 'JPG',
  'image/png': 'PNG',
  'application/msword': 'DOC',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
  'text/plain': 'TXT',
}

/**
 * Short type label shown in a file row ("PDF", "JPG"). The extension comes first,
 * because browsers leave `file.type` empty for many formats (e.g. `.adoc`).
 */
export const getFileTypeLabel = (file: File): string => {
  const dotIndex = file.name.lastIndexOf('.')
  if (dotIndex > 0 && dotIndex < file.name.length - 1) {
    return file.name.slice(dotIndex + 1).toUpperCase()
  }
  return MIME_LABELS[file.type] ?? ''
}

const UNITS = ['KB', 'MB', 'GB'] as const

/** Human-readable size in the given locale: "245 KB", "1,1 MB", "12 MB". */
export const formatFileSize = (bytes: number, locale?: string): string => {
  if (bytes < 1024) return `${bytes} B`

  let value = bytes / 1024
  let unitIndex = 0
  while (value >= 1024 && unitIndex < UNITS.length - 1) {
    value /= 1024
    unitIndex += 1
  }

  const formatter = new Intl.NumberFormat(locale, {
    maximumFractionDigits: unitIndex === 0 ? 0 : 1,
  })
  return `${formatter.format(value)} ${UNITS[unitIndex]}`
}

/** Allowed types from a react-dropzone `accept` map, as shown to users: "pdf, jpg, png". */
export const formatAcceptedTypes = (accept?: Accept): string => {
  if (!accept) return ''
  const types = Object.entries(accept).flatMap(([mime, extensions]) =>
    extensions.length > 0 ? extensions : [mime],
  )
  return [...new Set(types.map((type) => type.replace(/^\./, '').toLowerCase()))].join(
    ', ',
  )
}

/** Form values may hold an array, a `FileList` (legacy forms) or an empty string. */
export const toFileArray = (value: unknown): File[] => {
  if (Array.isArray(value)) return value
  if (typeof FileList !== 'undefined' && value instanceof FileList) {
    return Array.from(value)
  }
  return []
}
