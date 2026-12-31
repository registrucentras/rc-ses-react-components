import type {} from '@emotion/styled'
import type {} from '@mui/system'
import type {} from '@mui/x-date-pickers/themeAugmentation'

import RcSesIconProps from '@/assets/IconProps'
import RcSesAccordion from '@/components/common/Accordion'
import useAccordionController from '@/components/common/Accordion/hooks/useAccordionController'
import RcSesAdvancedList from '@/components/common/AdvancedList'
import RcSesAdvancedListItem from '@/components/common/AdvancedList/components/AdvancedListItem'
import RcSesAdvancedListItemShell from '@/components/common/AdvancedList/components/AdvancedListItemShell'
import RcSesAlert from '@/components/common/Alert'
import RcSesAvatar from '@/components/common/Avatar'
import RcSesBadge from '@/components/common/Badge'
import RcSesBottomNavItem from '@/components/common/BottomNavItem'
import RcSesBreadcrumbs from '@/components/common/Breadcrumbs'
import RcSesButton from '@/components/common/Button'
import RcSesButtonWithPopover from '@/components/common/Button/ButtonWithPopover'
import RcSesCard from '@/components/common/Card'
import RcSesCardShell from '@/components/common/CardShell'
import RcSesCardFooter from '@/components/common/CardShell/CardFooter'
import DataPagination from '@/components/common/DataPagination'
import RcSesDivider from '@/components/common/Divider'
import RcSesEmptyState from '@/components/common/EmptyState'
import RcSesFilterChip from '@/components/common/FilterChip'
import RcSesHeaderNavItem from '@/components/common/HeaderNavItem'
import RcSesIconWithCircularBackground from '@/components/common/IconWithCircularBackground'
import RcSesIconWithSquareBackground from '@/components/common/IconWithSquareBackground'
import RcSesImageCard from '@/components/common/ImageCard'
import RcSesLinkTile from '@/components/common/LinkTile'
import ListWithIcons from '@/components/common/ListWithIcons'
import RcSesMenuPanel from '@/components/common/MenuPanel'
import RcSesMenuPanelItem from '@/components/common/MenuPanelItem'
import RcSesSegmentedControl from '@/components/common/SegmentedControl'
import RcSesServiceLinks from '@/components/common/ServiceLinks'
import RcSesSideNavLayout from '@/components/common/SideNav/SideNavLayout'
import RcSesSnackbar from '@/components/common/Snackbar'
import {
  RcSesSnackbarProvider,
  useSnackbar,
} from '@/components/common/Snackbar/SnackbarProvider'
import RcSesStepCard from '@/components/common/StepCard'
import RcSesSwitch from '@/components/common/Switch'
import RcSesTab from '@/components/common/Tabs/Tab'
import RcSesTabPanel from '@/components/common/Tabs/TabPanel'
import RcSesTabs from '@/components/common/Tabs/Tabs'
import RcSesTabsWrapper from '@/components/common/Tabs/TabsWrapper'
import RcSesTitleBlock from '@/components/common/TitleBlock'
import RcSesTooltip from '@/components/common/Tooltip'
import RcSesFormControlWrapper from '@/components/form/components/FormControlWrapper'
import RcSesCheckbox from '@/components/form/inputs/Checkbox'
import RcSesCheckboxFormControl from '@/components/form/inputs/CheckboxFormControl'
import RcSesDatepicker from '@/components/form/inputs/Datepicker'
import RcSesFileDropzone from '@/components/form/inputs/FileDropzone'
import RcSesFileUpload from '@/components/form/inputs/FileUpload'
import RcSesFormControlLabel from '@/components/form/inputs/FormControlLabel'
import RcSesNumberStepper from '@/components/form/inputs/NumberStepper'
import RcSesPhoneInput from '@/components/form/inputs/PhoneInput'
import RcSesPhoneInputFormControl from '@/components/form/inputs/PhoneInputFormControl'
import RcSesRadioButtonGroup from '@/components/form/inputs/RadioButtonGroup'
import RcSesSearchInput from '@/components/form/inputs/SearchInput'
import RcSesSearchableField from '@/components/form/inputs/SearchableField'
import RcSesSelect from '@/components/form/inputs/Select'
import RcSesSimpleCheckbox from '@/components/form/inputs/SimpleCheckbox'
import RcSesTextField from '@/components/form/inputs/TextField'
import RcSesFooter from '@/components/layout/Footer'
import RcSesServiceFormActions from '@/components/layout/ServiceFormActions'
import RcSesServiceFormContainer from '@/components/layout/ServiceFormContainer/AccordionFormContainer'
import RcSesCardFormContainer from '@/components/layout/ServiceFormContainer/CardFormContainer'
import RcSesServiceHeader from '@/components/layout/ServiceHeader'
import RcSesServicePage from '@/components/layout/ServicePage'
import ServiceWizardStepper from '@/components/layout/ServiceWizardStepper'
import RcSesFullPageLoader from '@/components/loaders/FullPageLoader'
import RcSesLoader from '@/components/loaders/Loader'
import RcSesLoadingSpinner from '@/components/loaders/LoadingSpinner'
import RcSesBottomSheet from '@/components/overlays/BottomSheet'
import RcSesDialog from '@/components/overlays/Dialog'
import RcSesDrawer from '@/components/overlays/Drawer'
import RcSesModal from '@/components/overlays/Modal'
import RcSesTheme from '@/theme/light'
import RcSesPalette from '@/theme/palette'
import '@/theme/tokens.css'

import SelectableCardList from '../components/common/SelectableCardList'

declare module '@mui/x-date-pickers/models' {
  interface PickerValidDateLookup {
    'date-fns': Date
  }
}

export { RcSesPalette, RcSesTheme }
export { createRcSesTokenTheme } from '@/theme/tokenTheme'
export { setRcSesLanguage } from '@/i18n/i18n'
export type { RcSesTokenThemeOptions, RcSesNativeTheme } from '@/theme/tokenTheme'
export { RcSesAccordion, useAccordionController }
export { RcSesBottomNavItem }
export type { BottomNavItemProps } from '@/components/common/BottomNavItem'
export type { AccordionProps, AccordionMenuItem } from '@/components/common/Accordion'
export { RcSesLinkTile }
export type { LinkTileProps } from '@/components/common/LinkTile'
export { RcSesDivider }
export type { DividerProps } from '@/components/common/Divider'
export type { MenuPanelProps } from '@/components/common/MenuPanel'
export { RcSesMenuPanelItem }
export type { MenuPanelItemProps } from '@/components/common/MenuPanelItem'
export { RcSesAdvancedList, RcSesAdvancedListItem, RcSesAdvancedListItemShell }
export {
  RcSesAlert,
  RcSesAvatar,
  RcSesEmptyState,
  RcSesBadge,
  RcSesFilterChip,
  RcSesBreadcrumbs,
  RcSesButton,
  RcSesButtonWithPopover,
  RcSesFullPageLoader,
  RcSesLoader,
  RcSesLoadingSpinner,
  RcSesCard,
  RcSesCardShell,
  RcSesTitleBlock,
  RcSesMenuPanel,
  RcSesCardFooter,
  RcSesDialog,
  RcSesFooter,
  RcSesImageCard,
  RcSesSnackbar,
  RcSesSnackbarProvider,
  RcSesStepCard,
  RcSesSwitch,
  RcSesModal,
  RcSesBottomSheet,
  RcSesDrawer,
}
export { RcSesSegmentedControl }
export { RcSesHeaderNavItem }
export { RcSesSideNavLayout }
export { RcSesCheckbox, RcSesCheckboxFormControl, RcSesSimpleCheckbox }
export { default as RcSesCheckboxMark } from '@/components/common/CheckboxMark'
export type {
  EmptyStateProps,
  EmptyStateType,
  EmptyStateSize,
} from '@/components/common/EmptyState'
export type { CheckboxMarkProps } from '@/components/common/CheckboxMark'
export { default as RcSesRadioMark } from '@/components/common/RadioMark'
export type { RadioMarkProps } from '@/components/common/RadioMark'
export type { HeaderNavItemProps } from '@/components/common/HeaderNavItem'
export { useSnackbar }
export { RcSesDatepicker }
export type {
  DatepickerProps,
  DateRangeValue,
  RangeDatepickerProps,
} from '@/components/form/inputs/Datepicker'
export { RcSesFileUpload }
export { RcSesFileDropzone }
export { RcSesNumberStepper }
export { RcSesPhoneInput, RcSesPhoneInputFormControl }
export { RcSesRadioButtonGroup }
export { RcSesSearchInput }
export { RcSesSearchableField }
export { RcSesSelect }
export { RcSesTab, RcSesTabPanel, RcSesTabs, RcSesTabsWrapper }
export { RcSesTooltip }
export { RcSesTextField }
export type { TextFieldProps, TextFieldPreset } from '@/components/form/inputs/TextField'
export { DataPagination }
export { default as RcSesTable, RcSesTableDetailField } from '@/components/common/Table'
export type {
  RcSesTableCellType,
  RcSesTableColumn,
  RcSesTableDensity,
  RcSesTablePagination,
  RcSesTableProps,
  RcSesTableSelectionMode,
  RcSesTableSortDirection,
} from '@/components/common/Table'
export type { DataPaginationProps } from '@/components/common/DataPagination'
export { default as ExpandButton } from '@/components/common/DataPagination/components/ExpandButton'
export type { ExpandButtonProps } from '@/components/common/DataPagination/components/ExpandButton'
export { ListWithIcons }
export { RcSesServiceLinks }
export { ServiceWizardStepper }
export { RcSesFormControlLabel }
export { SelectableCardList }
export type * from './types'
export type { SnackbarSize, SnackbarState } from '@/components/common/Snackbar/types'

export {
  RcSesServiceFormActions,
  RcSesServiceFormContainer,
  RcSesCardFormContainer,
  RcSesFormControlWrapper,
  RcSesServiceHeader,
  RcSesServicePage,
}

export type { RcSesIconProps }
export { RcSesIconWithCircularBackground }
export { RcSesIconWithSquareBackground }

export * from './icons'

export { colorPrimitives, colorTokens } from '@/theme/colorTokens'

export { typographyTokens, typographyRoleVariants } from '@/theme/typographyTokens'
export type {
  RcSesTypographyRole,
  RcSesNamedTypographyVariant,
} from '@/theme/typographyTokens'

export { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'

export { layoutTokens } from '@/theme/layoutTokens'

export { borderTokens } from '@/theme/borderTokens'

export { sizeTokens } from '@/theme/sizeTokens'

export { effectTokens } from '@/theme/effectTokens'

export { backdropTokens } from '@/theme/backdropTokens'
