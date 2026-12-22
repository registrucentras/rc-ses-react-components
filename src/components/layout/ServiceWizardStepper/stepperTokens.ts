import { colorPrimitiveVars } from '@/theme/colorTokens'

// Figma's Stepper binds the Cyans/400 and Neutrals/800 primitives directly;
// no role matches.
const stepperColors = {
  progress: colorPrimitiveVars.cyans[400],
  label: colorPrimitiveVars.neutrals[800],
} as const

export default stepperColors
