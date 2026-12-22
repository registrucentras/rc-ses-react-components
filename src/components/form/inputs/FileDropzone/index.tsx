import { Stack } from '@mui/material'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  type DropEvent,
  type DropzoneOptions,
  ErrorCode,
  type FileError,
  type FileRejection,
  type FileWithPath,
  useDropzone,
} from 'react-dropzone'
import { type UseControllerProps, useController } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { v4 as uuidv4 } from 'uuid'

import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'

import DropzoneArea from './components/DropzoneArea'
import DropzoneFooter from './components/DropzoneFooter'
import DropzoneHeader from './components/DropzoneHeader'
import FileRow from './components/FileRow'
import { formatFileSize, getFileKey, getFileTypeLabel, toFileArray } from './utils/files'
import { type StateType } from './utils/getFileDropzoneSx'
import getRejectionMessage from './utils/getRejectionMessage'
import splitIncomingFiles from './utils/splitIncomingFiles'

type TControllerProps = UseControllerProps<any, any>
type ImmediateControllerProps = 'control' | 'disabled' | 'rules'

type TFieldProps = React.InputHTMLAttributes<HTMLInputElement>
type ImmediateFieldProps = 'onChange' | 'onBlur' | 'name'

interface WrapperSlotProps {
  /** Limits text under the hint, e.g. "Maks. 5 MB. Leidžiami tipai: pdf, jpg." */
  constraints?: string
  /** Extra caption under the file list. */
  helper?: string
  /** Replaces the built-in file counter text (shown only when `maxFiles` > 1). */
  counter?: string
}

type Props = Pick<TControllerProps, ImmediateControllerProps> &
  Pick<TFieldProps, ImmediateFieldProps> & {
    id?: string
    label?: React.ReactNode
    description?: React.ReactNode
    /** Replaces the default "Nutempkite failą čia arba įkelkite iš kompiuterio" text. */
    hint?: React.ReactNode
    errors?: { message?: string; type?: string }
    /** @internal Storybook only: renders a fixed visual state. */
    forceState?: StateType
    slotProps?: {
      controller?: Partial<Omit<TControllerProps, ImmediateControllerProps>>
      /**
       * Passed to react-dropzone. `maxFiles` is counted across every upload, not per
       * selection. `onDrop` is called after the component has updated the value, with
       * the files it added; files over the limit come in the rejections, duplicates
       * are left out.
       */
      dropzone?: Partial<DropzoneOptions>
      field?: Partial<Omit<TFieldProps, ImmediateFieldProps>>
      wrapper?: WrapperSlotProps
    }
  }

const visuallyHidden: React.CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  margin: -1,
  padding: 0,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
}

interface RejectedEntry {
  id: string
  file: File
  errors: readonly FileError[]
}

interface PendingFocus {
  list: 'files' | 'rejected'
  index: number
}

function RcSesFileDropzone(props: Props) {
  const { t, i18n } = useTranslation('input', {
    keyPrefix: 'components.RcSesFileDropzone',
  })

  const {
    control,
    disabled = false,
    errors,
    label,
    description,
    hint,
    rules,
    slotProps,
    forceState,
    ...fieldProps
  } = props
  const { name } = fieldProps

  const { constraints, helper, counter } = slotProps?.wrapper ?? {}

  const {
    maxFiles: maxFilesOption,
    onDrop: consumerOnDrop,
    ...dropzoneOptions
  } = slotProps?.dropzone ?? {}
  const maxFiles = maxFilesOption && maxFilesOption > 0 ? maxFilesOption : undefined
  const isSingleFile = maxFiles === 1

  const id = useMemo(() => fieldProps.id ?? uuidv4(), [fieldProps.id])
  const ids = {
    label: `${id}-label`,
    description: `${id}-description`,
    hint: `${id}-hint`,
    constraints: `${id}-constraints`,
    files: `${id}-files`,
    counter: `${id}-counter`,
    error: `${id}-errors`,
  }

  const { field } = useController({ control, name, rules, ...slotProps?.controller })
  const files = useMemo(() => toFileArray(field.value), [field.value])
  const fileCount = files.length
  const isLimitReached = !!maxFiles && fileCount >= maxFiles
  const isInactive = disabled || isLimitReached

  const [rejected, setRejected] = useState<RejectedEntry[]>([])
  const [duplicateNames, setDuplicateNames] = useState<string[]>([])
  const [announcement, setAnnouncement] = useState('')
  const rejectionSeq = useRef(0)

  const fileRowRefs = useRef(new Map<string, HTMLDivElement>())
  const rejectedRowRefs = useRef(new Map<string, HTMLDivElement>())
  const pendingFocus = useRef<PendingFocus | null>(null)

  const [lastValue, setLastValue] = useState<unknown>(field.value)
  const [isOwnChange, setIsOwnChange] = useState(false)

  const { onChange: onFieldChange } = field
  const setFiles = useCallback(
    (next: File[]) => {
      setIsOwnChange(true)
      onFieldChange(next)
    },
    [onFieldChange],
  )

  // The value was cleared from outside (`reset()`, `setValue`): drop the rejected
  // rows and duplicate messages too.
  if (field.value !== lastValue) {
    setLastValue(field.value)
    setIsOwnChange(false)
    if (!isOwnChange && fileCount === 0) {
      setRejected([])
      setDuplicateNames([])
    }
  }

  // A reset to a primitive default ('' over '') leaves the value as it was, so the
  // check above misses it. react-hook-form hands out a new `field.ref` after every
  // `reset()` (so refs get attached again): treat that as a reset too. Versions 7.54
  // to 7.59 do not behave this way, so the peer range leaves them out.
  const [lastFieldRef, setLastFieldRef] = useState(() => field.ref)
  if (field.ref !== lastFieldRef) {
    setLastFieldRef(() => field.ref)
    setRejected([])
    setDuplicateNames([])
  }

  const handleDrop = useCallback(
    (accepted: File[], rejections: FileRejection[], event: DropEvent) => {
      const { toAdd, duplicates, overflow } = splitIncomingFiles({
        incoming: accepted,
        existing: files,
        maxFiles,
      })

      const allRejections: FileRejection[] = [
        ...rejections,
        ...overflow.map((file) => ({
          // react-dropzone hands over FileWithPath objects; `onDrop` types them as File.
          file: file as FileWithPath,
          errors: [{ code: ErrorCode.TooManyFiles, message: 'Too many files' }],
        })),
      ]
      const newRejected: RejectedEntry[] = allRejections.map((rejection) => {
        rejectionSeq.current += 1
        return { ...rejection, id: `rejected-${rejectionSeq.current}` }
      })

      if (toAdd.length > 0) setFiles([...files, ...toAdd])
      if (newRejected.length > 0) setRejected((prev) => [...prev, ...newRejected])
      setDuplicateNames(duplicates.map((file) => file.name))

      setAnnouncement(
        [
          toAdd.length > 0 &&
            t('aria.addedFiles', { count: toAdd.length, fileName: toAdd[0].name }),
          newRejected.length > 0 &&
            t('aria.rejectedFiles', {
              count: newRejected.length,
              fileName: newRejected[0].file.name,
            }),
          ...duplicates.map((file) => t('duplicateFile', { fileName: file.name })),
        ]
          .filter(Boolean)
          .join(' '),
      )

      consumerOnDrop?.(toAdd, allRejections, event)
    },
    [files, maxFiles, setFiles, t, consumerOnDrop],
  )

  const {
    getRootProps,
    getInputProps,
    isDragActive,
    rootRef: uploadAreaRef,
  } = useDropzone({
    ...dropzoneOptions,
    // The limit is enforced in `handleDrop` across all uploads; react-dropzone
    // would only count one selection and reject all of it when it is too big.
    maxFiles: 0,
    disabled: isInactive,
    onDrop: handleDrop,
  })

  const state: StateType = (() => {
    if (forceState) return forceState
    if (isInactive) return 'Disabled'
    if (isDragActive) return 'Drag-over'
    if (errors) return 'Error'
    return 'Rest'
  })()

  const removeFile = (index: number) => {
    const removed = files[index]
    setFiles(files.filter((_, i) => i !== index))
    pendingFocus.current = { list: 'files', index }
    setAnnouncement(t('aria.removedMessage', { fileName: removed.name }))
  }

  const removeRejected = (index: number) => {
    const removed = rejected[index]
    setRejected((prev) => prev.filter((entry) => entry.id !== removed.id))
    pendingFocus.current = { list: 'rejected', index }
    setAnnouncement(t('aria.removedMessage', { fileName: removed.file.name }))
  }

  // After a removal: focus the next row of the same list, else the previous one,
  // else the upload area when it can take focus, else the last uploaded file.
  useEffect(() => {
    const target = pendingFocus.current
    if (!target) return
    pendingFocus.current = null

    const fileKeys = files.map(getFileKey)
    const [keys, refs] =
      target.list === 'files'
        ? [fileKeys, fileRowRefs.current]
        : [rejected.map((entry) => entry.id), rejectedRowRefs.current]
    const key = keys[target.index] ?? keys[target.index - 1]
    const row = key ? refs.get(key) : undefined

    if (row) {
      row.focus()
    } else if (!isInactive && uploadAreaRef.current) {
      uploadAreaRef.current.focus()
    } else {
      fileRowRefs.current.get(fileKeys[fileKeys.length - 1])?.focus()
    }
  }, [files, rejected, isInactive, uploadAreaRef])

  const describedBy =
    [
      description && ids.description,
      constraints && ids.constraints,
      maxFiles && maxFiles > 1 && ids.counter,
      errors && ids.error,
    ]
      .filter(Boolean)
      .join(' ') || undefined

  const rootProps = getRootProps({
    role: 'button',
    'aria-labelledby': label ? `${ids.label} ${ids.hint}` : ids.hint,
    'aria-describedby': describedBy,
    'aria-disabled': isInactive || undefined,
    'aria-invalid': !!errors || undefined,
    onBlur: field.onBlur,
  })

  // Lets react-hook-form focus the field (`setFocus`, focus on a validation error).
  const { ref: registerFieldRef } = field
  useEffect(() => {
    registerFieldRef({ focus: () => uploadAreaRef.current?.focus() })
  }, [registerFieldRef, uploadAreaRef])

  const rejectionContext = {
    accept: dropzoneOptions.accept,
    maxSize: dropzoneOptions.maxSize,
    minSize: dropzoneOptions.minSize,
    maxFiles,
    locale: i18n.language,
  }

  const showUploadArea = !(isSingleFile && fileCount > 0)
  const hasRows = fileCount > 0 || rejected.length > 0

  return (
    <Stack sx={{ gap: spacingRoleBasedTokens['space-8'], width: '100%' }}>
      <DropzoneHeader
        inputId={id}
        labelId={ids.label}
        descriptionId={ids.description}
        label={label}
        description={description}
        required={!!rules?.required}
        disabled={disabled}
      />

      <Stack sx={{ gap: spacingRoleBasedTokens['space-8'] }}>
        {showUploadArea && (
          <DropzoneArea
            rootProps={rootProps}
            inputProps={getInputProps({
              ...slotProps?.field,
              id,
              name: field.name,
              disabled: isInactive,
            })}
            hintId={ids.hint}
            constraintsId={ids.constraints}
            hint={hint}
            constraints={constraints}
            state={state}
            hasError={!!errors}
            isSingleFile={isSingleFile}
          />
        )}

        {hasRows && (
          <Stack
            id={ids.files}
            role='list'
            aria-label={t('aria.filesList')}
            sx={{ gap: spacingRoleBasedTokens['space-8'] }}
          >
            {files.map((file, index) => {
              const key = getFileKey(file)
              const size = formatFileSize(file.size, i18n.language)
              const type = getFileTypeLabel(file)
              return (
                <FileRow
                  key={key}
                  ref={(element) => {
                    if (element) fileRowRefs.current.set(key, element)
                    else fileRowRefs.current.delete(key)
                  }}
                  fileName={file.name}
                  detail={type ? `${type}, ${size}` : size}
                  disabled={disabled}
                  removeLabel={t('delete')}
                  removeAriaLabel={t('aria.removeFile', { fileName: file.name })}
                  onRemove={() => removeFile(index)}
                />
              )
            })}

            {rejected.map((entry, index) => (
              <FileRow
                key={entry.id}
                ref={(element) => {
                  if (element) rejectedRowRefs.current.set(entry.id, element)
                  else rejectedRowRefs.current.delete(entry.id)
                }}
                rejected
                fileName={entry.file.name}
                detail={getRejectionMessage(
                  entry.errors,
                  entry.file,
                  rejectionContext,
                  t,
                )}
                disabled={disabled}
                removeLabel={t('delete')}
                removeAriaLabel={t('aria.removeFile', { fileName: entry.file.name })}
                onRemove={() => removeRejected(index)}
              />
            ))}
          </Stack>
        )}

        <DropzoneFooter
          counterId={ids.counter}
          errorId={ids.error}
          maxFiles={maxFiles}
          fileCount={fileCount}
          counter={counter}
          helper={helper}
          duplicateNames={duplicateNames}
          errors={errors}
          disabled={disabled}
        />
      </Stack>

      <div role='status' aria-live='polite' aria-atomic='true' style={visuallyHidden}>
        {announcement}
      </div>
    </Stack>
  )
}

export default RcSesFileDropzone
