import {
  ArrowLeftIcon as ArrowLeft,
  ArrowRightIcon as ArrowRight,
  ArrowsClockwiseIcon as ArrowsClockwise,
  ArrowsInLineVerticalIcon as ArrowsInLineVertical,
  ArrowsOutLineVerticalIcon as ArrowsOutLineVertical,
  BarcodeIcon as Barcode,
  BookOpenTextIcon as BookOpenText,
  BriefcaseIcon as Briefcase,
  BuildingOfficeIcon as BuildingOffice,
  CalendarBlankIcon as CalendarBlank,
  CaretDoubleLeftIcon as CaretDoubleLeft,
  CaretDoubleRightIcon as CaretDoubleRight,
  CaretDownIcon as CaretDown,
  CaretLeftIcon as CaretLeft,
  CaretRightIcon as CaretRight,
  CaretUpIcon as CaretUp,
  CheckIcon as Check,
  CheckCircleIcon as CheckCircle,
  CheckSquareIcon as CheckSquare,
  CircleIcon as Circle,
  ClockIcon as Clock,
  CopyIcon as Copy,
  DatabaseIcon as Database,
  DotsThreeIcon as DotsThree,
  EnvelopeSimpleIcon as EnvelopeSimple,
  EyeIcon as Eye,
  FileIcon as File,
  FilePdfIcon as FilePdf,
  FilesIcon as Files,
  FolderSimpleUserIcon as FolderSimpleUser,
  FunnelIcon as Funnel,
  GearIcon as Gear,
  HouseIcon as House,
  HouseLineIcon as HouseLine,
  InfoIcon as Info,
  InvoiceIcon as Invoice,
  ListIcon as List,
  ListDashesIcon as ListDashes,
  MagnifyingGlassIcon as MagnifyingGlass,
  MapPinIcon as MapPin,
  MapPinAreaIcon as MapPinArea,
  MinusIcon as Minus,
  NotePencilIcon as NotePencil,
  PencilSimpleLineIcon as PencilSimpleLine,
  PersonSimpleCircleIcon as PersonSimpleCircle,
  PhoneIcon as Phone,
  PhoneCallIcon as PhoneCall,
  PlusIcon as Plus,
  QuestionIcon as Question,
  ReceiptIcon as Receipt,
  ScalesIcon as Scales,
  ScrollIcon as Scroll,
  ShoppingCartIcon as ShoppingCart,
  SignOutIcon as SignOut,
  SignatureIcon as Signature,
  SpinnerGapIcon as SpinnerGap,
  SquareIcon as Square,
  TagIcon as Tag,
  TextAaIcon as TextAa,
  TrashIcon as Trash,
  UploadSimpleIcon as UploadSimple,
  UserIcon as User,
  UserListIcon as UserList,
  WarningIcon as Warning,
  WarningCircleIcon as WarningCircle,
  WarningDiamondIcon as WarningDiamond,
  XIcon as X,
  XCircleIcon as XCircle,
} from '@phosphor-icons/react'

import createIcon from './createIcon'

// One line per icon. Pass `{ size, weight }` only when the default (24, regular) differs,
// and `name` only when the export name doesn't follow `<Phosphor name><Weight>Icon`.
// The pure annotation lets consumers' bundlers drop the icons they don't import.
export const ArrowLeftIcon = /* @__PURE__ */ createIcon(ArrowLeft)
export const ArrowRightIcon = /* @__PURE__ */ createIcon(ArrowRight)
export const ArrowsClockwiseIcon = /* @__PURE__ */ createIcon(ArrowsClockwise)
export const BarcodeIcon = /* @__PURE__ */ createIcon(Barcode)
export const TextAaIcon = /* @__PURE__ */ createIcon(TextAa)
export const BookOpenTextIcon = /* @__PURE__ */ createIcon(BookOpenText)
export const BriefcaseIcon = /* @__PURE__ */ createIcon(Briefcase)
export const BuildingOfficeIcon = /* @__PURE__ */ createIcon(BuildingOffice)
export const PersonSimpleCircleIcon = /* @__PURE__ */ createIcon(PersonSimpleCircle)
export const CalendarBlankIcon = /* @__PURE__ */ createIcon(CalendarBlank)
export const CaretDoubleLeftBoldIcon = /* @__PURE__ */ createIcon(CaretDoubleLeft, {
  size: 16,
  weight: 'bold',
})
export const CaretDoubleRightBoldIcon = /* @__PURE__ */ createIcon(CaretDoubleRight, {
  size: 16,
  weight: 'bold',
})
export const CaretDownBoldIcon = /* @__PURE__ */ createIcon(CaretDown, {
  size: 16,
  weight: 'bold',
})
export const CaretDownFill = /* @__PURE__ */ createIcon(CaretDown, {
  weight: 'fill',
  name: 'CaretDownFill',
})
export const CaretDownIcon = /* @__PURE__ */ createIcon(CaretDown)
export const CaretLeftBoldIcon = /* @__PURE__ */ createIcon(CaretLeft, {
  size: 16,
  weight: 'bold',
})
export const CaretLeftIcon = /* @__PURE__ */ createIcon(CaretLeft, { size: 16 })
export const CaretLeftFill = /* @__PURE__ */ createIcon(CaretLeft, {
  weight: 'fill',
  name: 'CaretLeftFill',
})
export const CaretRightIcon = /* @__PURE__ */ createIcon(CaretRight, { size: 16 })
export const CaretRightBoldIcon = /* @__PURE__ */ createIcon(CaretRight, {
  size: 16,
  weight: 'bold',
})
export const CaretRightFill = /* @__PURE__ */ createIcon(CaretRight, {
  weight: 'fill',
  name: 'CaretRightFill',
})
export const CaretUpBoldIcon = /* @__PURE__ */ createIcon(CaretUp, {
  size: 16,
  weight: 'bold',
})
export const CaretUpIcon = /* @__PURE__ */ createIcon(CaretUp, { size: 16 })
export const CheckBoldIcon = /* @__PURE__ */ createIcon(CheckSquare, {
  weight: 'fill',
  name: 'CheckBoldIcon',
})
export const CheckCircleFillIcon = /* @__PURE__ */ createIcon(CheckCircle, {
  weight: 'fill',
})
export const CheckIcon = /* @__PURE__ */ createIcon(Check)
export const CheckUncheckedBoldIcon = /* @__PURE__ */ createIcon(Square, {
  name: 'CheckUncheckedBoldIcon',
})
export const CircleFilledIcon = /* @__PURE__ */ createIcon(Circle, {
  weight: 'fill',
  name: 'CircleFilledIcon',
})
export const ClockIcon = /* @__PURE__ */ createIcon(Clock)
export const CloseIcon = /* @__PURE__ */ createIcon(X, { name: 'CloseIcon' })
export const CollapseChevronsIcon = /* @__PURE__ */ createIcon(ArrowsInLineVertical, {
  size: 16,
  weight: 'bold',
  name: 'CollapseChevronsIcon',
})
export const CopyIcon = /* @__PURE__ */ createIcon(Copy)
export const DatabaseIcon = /* @__PURE__ */ createIcon(Database)
export const DotsThreeIcon = /* @__PURE__ */ createIcon(DotsThree)
export const EnvelopeSimpleIcon = /* @__PURE__ */ createIcon(EnvelopeSimple)
export const ExpandChevronsIcon = /* @__PURE__ */ createIcon(ArrowsOutLineVertical, {
  size: 16,
  weight: 'bold',
  name: 'ExpandChevronsIcon',
})
export const EyeIcon = /* @__PURE__ */ createIcon(Eye)
export const FileIcon = /* @__PURE__ */ createIcon(File)
export const FilePdfIcon = /* @__PURE__ */ createIcon(FilePdf)
export const FilesIcon = /* @__PURE__ */ createIcon(Files)
export const FolderSimpleUserIcon = /* @__PURE__ */ createIcon(FolderSimpleUser)
export const FunnelIcon = /* @__PURE__ */ createIcon(Funnel)
export const HouseIcon = /* @__PURE__ */ createIcon(House)
export const HouseLineIcon = /* @__PURE__ */ createIcon(HouseLine)
export const InfoFillIcon = /* @__PURE__ */ createIcon(Info, { weight: 'fill' })
export const InfoIcon = /* @__PURE__ */ createIcon(Info)
export const InvoiceIcon = /* @__PURE__ */ createIcon(Invoice)
export const ListDashesIcon = /* @__PURE__ */ createIcon(ListDashes)
export const ListIcon = /* @__PURE__ */ createIcon(List)
export const MagnifyingGlassIcon = /* @__PURE__ */ createIcon(MagnifyingGlass)
export const MapPinAreaIcon = /* @__PURE__ */ createIcon(MapPinArea)
export const MapPinIcon = /* @__PURE__ */ createIcon(MapPin)
export const MinusBoldIcon = /* @__PURE__ */ createIcon(Minus, {
  size: 16,
  weight: 'bold',
})
export const MinusIcon = /* @__PURE__ */ createIcon(Minus, { size: 16 })
export const NotePencilIcon = /* @__PURE__ */ createIcon(NotePencil, { size: 16 })
export const PencilSimpleLineIcon = /* @__PURE__ */ createIcon(PencilSimpleLine)
export const PhoneCallIcon = /* @__PURE__ */ createIcon(PhoneCall)
export const PhoneIcon = /* @__PURE__ */ createIcon(Phone)
export const PlusBoldIcon = /* @__PURE__ */ createIcon(Plus, { size: 16, weight: 'bold' })
export const PlusIcon = /* @__PURE__ */ createIcon(Plus, { size: 16 })
export const QuestionFillIcon = /* @__PURE__ */ createIcon(Question, {
  size: 16,
  weight: 'fill',
})
export const QuestionIcon = /* @__PURE__ */ createIcon(Question, { size: 16 })
export const ReceiptIcon = /* @__PURE__ */ createIcon(Receipt)
export const ScalesIcon = /* @__PURE__ */ createIcon(Scales)
export const ScrollIcon = /* @__PURE__ */ createIcon(Scroll)
export const ShoppingCartIcon = /* @__PURE__ */ createIcon(ShoppingCart)
export const SignatureIcon = /* @__PURE__ */ createIcon(Signature)
export const SpinnerGapBoldIcon = /* @__PURE__ */ createIcon(SpinnerGap, {
  weight: 'bold',
})
export const TagIcon = /* @__PURE__ */ createIcon(Tag)
export const TrashIcon = /* @__PURE__ */ createIcon(Trash)
export const UploadSimpleIcon = /* @__PURE__ */ createIcon(UploadSimple)
export const UserIcon = /* @__PURE__ */ createIcon(User)
export const UserListIcon = /* @__PURE__ */ createIcon(UserList)
export const WarningCircleIcon = /* @__PURE__ */ createIcon(WarningCircle, {
  weight: 'fill',
  name: 'WarningCircleIcon',
})
export const WarningDiamondFillIcon = /* @__PURE__ */ createIcon(WarningDiamond, {
  weight: 'fill',
})
export const WarningFillIcon = /* @__PURE__ */ createIcon(Warning, { weight: 'fill' })
export const XCircleFillIcon = /* @__PURE__ */ createIcon(XCircle, { weight: 'fill' })
export const GearIcon = /* @__PURE__ */ createIcon(Gear)
export const SignOutIcon = /* @__PURE__ */ createIcon(SignOut)
