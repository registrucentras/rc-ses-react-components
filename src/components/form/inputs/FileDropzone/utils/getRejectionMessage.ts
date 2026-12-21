import type { TFunction } from 'i18next'
import { type Accept, ErrorCode, type FileError } from 'react-dropzone'

import { formatAcceptedTypes, formatFileSize } from './files'

export interface RejectionContext {
  accept?: Accept
  maxSize?: number
  minSize?: number
  maxFiles?: number
  locale?: string
}

/** Localized reason for a react-dropzone error; custom `validator` codes keep their message. */
const getErrorMessage = (
  error: FileError,
  file: File,
  context: RejectionContext,
  t: TFunction,
): string => {
  const { accept, maxSize, minSize, maxFiles, locale } = context

  // `error.code` is `ErrorCode | string` (custom validators), so compare as strings.
  switch (error.code) {
    case ErrorCode.FileTooLarge as string:
      return maxSize !== undefined
        ? t('rejection.fileTooLarge', {
            size: formatFileSize(file.size, locale),
            maxSize: formatFileSize(maxSize, locale),
          })
        : error.message
    case ErrorCode.FileTooSmall as string:
      return minSize !== undefined
        ? t('rejection.fileTooSmall', {
            size: formatFileSize(file.size, locale),
            minSize: formatFileSize(minSize, locale),
          })
        : error.message
    case ErrorCode.FileInvalidType as string: {
      const types = formatAcceptedTypes(accept)
      return types
        ? t('rejection.fileInvalidType', { types })
        : t('rejection.fileInvalidTypeGeneric')
    }
    case ErrorCode.TooManyFiles as string:
      return maxFiles
        ? t('rejection.tooManyFiles', { maxFiles })
        : t('rejection.tooManyFilesGeneric')
    default:
      return error.message
  }
}

export default function getRejectionMessage(
  errors: readonly FileError[],
  file: File,
  context: RejectionContext,
  t: TFunction,
): string {
  const messages = errors.map((error) => getErrorMessage(error, file, context, t))
  return [...new Set(messages)].join(' ')
}
