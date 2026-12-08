import{l,j as e,u as p,t as d,C as P,v as g,ak as x}from"./iframe-C-Fd-M_m.js";import{u as _}from"./index.esm-Ci1zKIZ2.js";import{A as y}from"./index-DjYTM1BD.js";import{R as z}from"./index-C_yD_d9y.js";import{R as s}from"./index-Qk1_oTkQ.js";import{R as W}from"./index-Cr86PKyL.js";import{R as L}from"./index-BVZJqz2c.js";import{R as U}from"./SimpleCheckbox-DpANQkIB.js";import{S as o}from"./Stack-CKTRY4qp.js";import{T as n}from"./Typography-BlrK4ln0.js";import{R as N}from"./Radio-_pvATh7m.js";import{A as k}from"./Avatar-DOtrCl1s.js";import"./preload-helper-PPVm8Dsz.js";import"./motion-BNZ_kJWc.js";import"./Transition-BCb3mLHW.js";import"./utils-CDc0CroC.js";import"./useReducedMotion-Dz929R_b.js";import"./useTheme-BieAo1UN.js";import"./memoTheme-CpCKK-BX.js";import"./useSlot-Zn_xhsXN.js";import"./mergeSlotProps-pmSjKoBz.js";import"./useForkRef-R8RY5zBT.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./usePrefersReducedMotion-DSPHBZiV.js";import"./Box-Yi6vzhaX.js";import"./useTranslation-CuYNLml4.js";import"./index-DAzBN04a.js";import"./index-FACuGfKT.js";import"./CircularProgress-C4yBQEKV.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Button-DtRx034O.js";import"./ButtonBase-DJbDG128.js";import"./useTimeout-CbUXN1uK.js";import"./Switch-DsGG5pGP.js";import"./SwitchBase-B8XE9WiX.js";import"./useFormControl-CSuRDAIk.js";import"./useControlled-DE_L-6Ia.js";import"./mergeSlotProps-DENK4OlO.js";import"./FormControlLabel-DgGu2UJ_.js";import"./index-BF1rM3La.js";import"./index-DJkux0-p.js";import"./getThemeProps-15BgsnDa.js";import"./FormControl-CfbKUpgv.js";import"./isMuiElement-D0G9hrum.js";import"./FormLabel-BBCNCOrL.js";import"./FormHelperText-D0jZBTV3.js";import"./v4-Dnyct6Ft.js";import"./Autocomplete-B-Zoc4GH.js";import"./Select-C6yPziVm.js";import"./useSlotProps-DhrsEKDI.js";import"./Popover-KceFR5uz.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-j7myhTuB.js";import"./getReactElementRef-DX4u3RdD.js";import"./Modal-B5BpN-MM.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-BYhGiib4.js";import"./index-Bs37wIra.js";import"./index-Do2Qzzax.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-aFM4RTJX.js";import"./Paper-DB2_ANIX.js";import"./MenuList-CsDjzeTo.js";import"./useRovingTabIndex-BCbm9dul.js";import"./List-DcH8nNgK.js";import"./OutlinedInput-Bt3DPjAC.js";import"./createSvgIcon-BuGuSEiL.js";import"./Close-CsjwRU0i.js";import"./Popper-Dz3nLSNx.js";import"./Chip-BGwyE6HQ.js";import"./IconButton-DaCKArrb.js";import"./TextField-D-qVZLTI.js";import"./loading-uEuuDwis.js";import"./Skeleton-QghPWfnv.js";import"./Checkbox-CudgTL_8.js";import"./styled-CTxVMJhI.js";import"./useThemeProps-BqePo_CT.js";const i={height:"auto",padding:"0.5rem 0.25rem",fontWeight:d["font-weight-button-regular"],lineHeight:"1.25rem",color:p.primary[700]},xn={title:"Organisms/AdvancedListItemShell",component:y,tags:["autodocs"],argTypes:{leading:{control:!1},content:{control:!1},trailing:{control:!1},expanded:{control:!1},onClick:{control:!1},testIds:{control:!1}},args:{content:e.jsxs(o,{sx:{gap:"0.5rem"},children:[e.jsx(n,{variant:"body2",sx:{fontWeight:d["font-weight-semibold"]},children:"Įrašo pavadinimas"}),e.jsx(n,{variant:"body2",sx:{color:p.grey[600]},children:"a.k. 3880819****"})]}),state:"rest"}},T={parameters:{docs:{description:{story:"Only the required `content` slot is filled. `leading`, `trailing` and `expanded` are all omitted, so those are not rendered at all."},source:{code:`<AdvancedListItemShell
    content={
      <Stack sx={{ gap: '0.5rem' }}>
        <Typography variant='body2' sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}>
          Įrašo pavadinimas
        </Typography>
        <Typography variant='body2' sx={{ color: palette.grey[600] }}>
          a.k. 3880819****
        </Typography>
      </Stack>
    }
  />`}}}},u={args:{state:"selected"},parameters:{docs:{description:{story:"Same slots as `Main`, but `state` is set to `selected`. The shell only changes its own border/background styling — slot content is untouched."},source:{code:`<AdvancedListItemShell
    state='selected'
    content={
      <Stack sx={{ gap: '0.5rem' }}>
        <Typography
          variant='body2'
          sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
        >
          Įrašo pavadinimas
        </Typography>
        <Typography variant='body2' sx={{ color: palette.grey[600] }}>
          a.k. 3880819****
        </Typography>
      </Stack>
    }
  />`}}}},v={args:{state:"disabled"},parameters:{docs:{description:{story:"`state` is set to `disabled`. The shell dims itself, ignores `onClick`, and marks its root `inert` so any controls rendered into the slots are also removed from the tab order and assistive tech, not just visually blocked from the mouse."},source:{code:`<AdvancedListItemShell
    state='disabled'
    content={
      <Stack sx={{ gap: '0.5rem' }}>
        <Typography
          variant='body2'
          sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
        >
          Įrašo pavadinimas
        </Typography>
        <Typography variant='body2' sx={{ color: palette.grey[600] }}>
          a.k. 3880819****
        </Typography>
      </Stack>
    }
  />`}}}},b={args:{state:"error"},parameters:{docs:{description:{story:"`state` is set to `error`, which only swaps the border color token used by the shell. No slot content or layout changes are needed to represent this state."},source:{code:`<AdvancedListItemShell
    state='error'
    content={
      <Stack sx={{ gap: '0.5rem' }}>
        <Typography
          variant='body2'
          sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
        >
          Įrašo pavadinimas
        </Typography>
        <Typography variant='body2' sx={{ color: palette.grey[600] }}>
          a.k. 3880819****
        </Typography>
      </Stack>
    }
  />`}}}},I={args:{leading:e.jsx(k,{children:"AB"}),trailing:e.jsxs(o,{direction:"row",sx:{gap:"0.5rem",alignItems:"center"},children:[e.jsx(s,{variant:"link",startIcon:e.jsx(x,{size:20}),onClick:()=>{},sx:i,children:"Keisti"}),e.jsx(s,{variant:"link",startIcon:e.jsx(g,{size:20}),onClick:()=>{},sx:i,children:"Pašalinti"})]})},parameters:{docs:{description:{story:"Passes plain elements directly as the `leading` (an avatar) and `trailing` (a `Stack` of `RcSesButton` link-style action buttons, the same look `AdvancedListItem` uses for its `actions` trailing type) slots."},source:{code:`<AdvancedListItemShell
    content={
      <Stack sx={{ gap: '0.5rem' }}>
        <Typography
          variant='body2'
          sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
        >
          Įrašo pavadinimas
        </Typography>
        <Typography variant='body2' sx={{ color: palette.grey[600] }}>
          a.k. 3880819****
        </Typography>
      </Stack>
    }
    leading={<Avatar>AB</Avatar>}
    trailing={
      <Stack direction='row' sx={{ gap: '0.5rem', alignItems: 'center' }}>
        <RcSesButton variant='link' startIcon={<NotePencilIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Keisti
        </RcSesButton>
        <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Pašalinti
        </RcSesButton>
      </Stack>
    }
  />`}}}},f={args:{container:"row",leading:e.jsx(k,{children:"AB"}),trailing:e.jsxs(o,{direction:"row",sx:{gap:"0.5rem",alignItems:"center"},children:[e.jsx(s,{variant:"link",startIcon:e.jsx(x,{size:20}),onClick:()=>{},sx:i,children:"Keisti"}),e.jsx(s,{variant:"link",startIcon:e.jsx(g,{size:20}),onClick:()=>{},sx:i,children:"Pašalinti"})]})},parameters:{docs:{description:{story:'`container` is set to `"row"`, the flush-list-row look: no border or corner radius, just a bottom divider in the same state-driven color the `"card"` look uses for its border. Useful when several shells are stacked directly against each other, like rows in a table.'},source:{code:`<AdvancedListItemShell
    container='row'
    content={
      <Stack sx={{ gap: '0.5rem' }}>
        <Typography
          variant='body2'
          sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
        >
          Įrašo pavadinimas
        </Typography>
        <Typography variant='body2' sx={{ color: palette.grey[600] }}>
          a.k. 3880819****
        </Typography>
      </Stack>
    }
    leading={<Avatar>AB</Avatar>}
    trailing={
      <Stack direction='row' sx={{ gap: '0.5rem', alignItems: 'center' }}>
        <RcSesButton variant='link' startIcon={<NotePencilIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Keisti
        </RcSesButton>
        <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Pašalinti
        </RcSesButton>
      </Stack>
    }
  />`}}}},w={args:{container:"row",state:"selected",leading:e.jsx(k,{children:"AB"}),trailing:e.jsxs(o,{direction:"row",sx:{gap:"0.5rem",alignItems:"center"},children:[e.jsx(s,{variant:"link",startIcon:e.jsx(x,{size:20}),onClick:()=>{},sx:i,children:"Keisti"}),e.jsx(s,{variant:"link",startIcon:e.jsx(g,{size:20}),onClick:()=>{},sx:i,children:"Pašalinti"})]})},parameters:{docs:{description:{story:'`container` is set to `"row"` and `state` is `"selected"`. Shows the row layout with selected state styling — full border in primary color and cyan background tint.'},source:{code:`<AdvancedListItemShell
    container='row'
    state='selected'
    content={
      <Stack sx={{ gap: '0.5rem' }}>
        <Typography
          variant='body2'
          sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
        >
          Įrašo pavadinimas
        </Typography>
        <Typography variant='body2' sx={{ color: palette.grey[600] }}>
          a.k. 3880819****
        </Typography>
      </Stack>
    }
    leading={<Avatar>AB</Avatar>}
    trailing={
      <Stack direction='row' sx={{ gap: '0.5rem', alignItems: 'center' }}>
        <RcSesButton variant='link' startIcon={<NotePencilIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Keisti
        </RcSesButton>
        <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Pašalinti
        </RcSesButton>
      </Stack>
    }
  />`}}}},C={args:{container:"row",state:"error",leading:e.jsx(k,{children:"AB"}),trailing:e.jsxs(o,{direction:"row",sx:{gap:"0.5rem",alignItems:"center"},children:[e.jsx(s,{variant:"link",startIcon:e.jsx(x,{size:20}),onClick:()=>{},sx:i,children:"Keisti"}),e.jsx(s,{variant:"link",startIcon:e.jsx(g,{size:20}),onClick:()=>{},sx:i,children:"Pašalinti"})]})},parameters:{docs:{description:{story:'`container` is set to `"row"` and `state` is `"error"`. Shows the row layout with error state styling — full border in error color.'},source:{code:`<AdvancedListItemShell
    container='row'
    state='error'
    content={
      <Stack sx={{ gap: '0.5rem' }}>
        <Typography
          variant='body2'
          sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
        >
          Įrašo pavadinimas
        </Typography>
        <Typography variant='body2' sx={{ color: palette.grey[600] }}>
          a.k. 3880819****
        </Typography>
      </Stack>
    }
    leading={<Avatar>AB</Avatar>}
    trailing={
      <Stack direction='row' sx={{ gap: '0.5rem', alignItems: 'center' }}>
        <RcSesButton variant='link' startIcon={<NotePencilIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Keisti
        </RcSesButton>
        <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Pašalinti
        </RcSesButton>
      </Stack>
    }
  />`}}}},A={render:c=>{const[t,a]=l.useState(!0);return e.jsx(y,{...c,isExpanded:t,onClick:()=>a(r=>!r),expanded:e.jsxs(o,{sx:{gap:"0.5rem"},children:[e.jsx(n,{variant:"body2",children:"Papildoma informacija apie šį įrašą."}),e.jsx(n,{variant:"body2",sx:{color:p.grey[600]},children:"Antra papildomos informacijos eilutė."})]})})},args:{container:"row",leading:e.jsx(k,{children:"AB"}),trailing:e.jsxs(o,{direction:"row",sx:{gap:"0.5rem",alignItems:"center"},children:[e.jsx(s,{variant:"link",startIcon:e.jsx(x,{size:20}),onClick:()=>{},sx:i,children:"Keisti"}),e.jsx(s,{variant:"link",startIcon:e.jsx(g,{size:20}),onClick:()=>{},sx:i,children:"Pašalinti"})]})},parameters:{docs:{description:{story:'Combines `container="row"` with `isExpanded`/`onClick` to show a row-style expandable. Clicks the main row content to expand/collapse; clicking inside the expanded section does not collapse.'},source:{code:`const [isExpanded, setIsExpanded] = useState(false)

<AdvancedListItemShell
  container='row'
  content={
    <Stack sx={{ gap: '0.5rem' }}>
      <Typography
        variant='body2'
        sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
      >
        Įrašo pavadinimas
      </Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        a.k. 3880819****
      </Typography>
    </Stack>
  }
  leading={<Avatar>AB</Avatar>}
  trailing={
    <Stack direction='row' sx={{ gap: '0.5rem', alignItems: 'center' }}>
      <RcSesButton variant='link' startIcon={<NotePencilIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
        Keisti
      </RcSesButton>
      <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
        Pašalinti
      </RcSesButton>
    </Stack>
  }
  isExpanded={isExpanded}
  onClick={() => setIsExpanded((prev) => !prev)}
  expanded={
    <Stack sx={{ gap: '0.5rem' }}>
      <Typography variant='body2'>Papildoma informacija apie šį įrašą.</Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        Antra papildomos informacijos eilutė.
      </Typography>
    </Stack>
  }
/>`}}}},B={render:c=>{const[t,a]=l.useState(!1);return e.jsx(y,{...c,isExpanded:t,onClick:()=>a(r=>!r),expanded:e.jsxs(o,{sx:{gap:"0.5rem"},children:[e.jsx(n,{variant:"body2",children:"Papildoma informacija apie šį įrašą."}),e.jsx(n,{variant:"body2",sx:{color:p.grey[600]},children:"Antra papildomos informacijos eilutė."})]})})},parameters:{docs:{description:{story:"Uses a custom `render` with local `useState` to own the `isExpanded` boolean. `onClick` toggles it and is wired to the root element by the shell; the `expanded` slot content stays the same node the whole time."},source:{code:`const [isExpanded, setIsExpanded] = useState(false)

<AdvancedListItemShell
  content={
    <Stack sx={{ gap: '0.5rem' }}>
      <Typography
        variant='body2'
        sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
      >
        Įrašo pavadinimas
      </Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        a.k. 3880819****
      </Typography>
    </Stack>
  }
  isExpanded={isExpanded}
  onClick={() => setIsExpanded((prev) => !prev)}
  expanded={
    <Stack sx={{ gap: '0.5rem' }}>
      <Typography variant='body2'>Papildoma informacija apie šį įrašą.</Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        Antra papildomos informacijos eilutė.
      </Typography>
    </Stack>
  }
/>`}}}},m={args:{isExpanded:!0,expanded:e.jsxs(o,{sx:{gap:"0.5rem"},children:[e.jsx(n,{variant:"body2",children:"Papildoma informacija apie šį įrašą."}),e.jsx(n,{variant:"body2",sx:{color:p.grey[600]},children:"Antra papildomos informacijos eilutė."})]})},parameters:{docs:{description:{story:"Same `expanded` slot content as `Expandable`, but with `isExpanded` set to `true` directly in `args` instead of via local state, so the story renders open from the first paint — used as the visual-regression baseline for the expanded state."},source:{code:`<AdvancedListItemShell
  content={
    <Stack sx={{ gap: '0.5rem' }}>
      <Typography
        variant='body2'
        sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
      >
        Įrašo pavadinimas
      </Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        a.k. 3880819****
      </Typography>
    </Stack>
  }
  isExpanded
  expanded={
    <Stack sx={{ gap: '0.5rem' }}>
      <Typography variant='body2'>Papildoma informacija apie šį įrašą.</Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        Antra papildomos informacijos eilutė.
      </Typography>
    </Stack>
  }
/>`}}}},R={render:c=>{const[t,a]=l.useState(!1);return e.jsx(y,{...c,state:t?"selected":"rest",onClick:()=>a(r=>!r),leading:e.jsx(N,{checked:t,onChange:()=>a(r=>!r),slotProps:{input:{"aria-label":"Pažymėti elementą"}},sx:{width:"1.375rem",height:"1.375rem",margin:0,padding:"0.0625rem","& svg":{width:"1.25rem",height:"1.25rem"}}}),trailing:e.jsx(s,{variant:"link",startIcon:e.jsx(g,{size:20}),onClick:()=>{},sx:i,children:"Pašalinti"})})},parameters:{docs:{description:{story:"`leading` is a `Radio`, `content` is a title + subtitle, and `trailing` has an action."},source:{code:`const [selected, setSelected] = useState(false)

<AdvancedListItemShell
  state={selected ? 'selected' : 'rest'}
  onClick={() => setSelected((prev) => !prev)}
  leading={
    <Radio
      checked={selected}
      onChange={() => setSelected((prev) => !prev)}
      slotProps={{ input: { 'aria-label': 'Pažymėti elementą' } }}
      sx={{
        width: '1.375rem',
        height: '1.375rem',
        margin: 0,
        padding: '0.0625rem',
        '& svg': { width: '1.25rem', height: '1.25rem' },
      }}
    />
  }
  content={
    <Stack sx={{ gap: '0.4375rem' }}>
      <Typography
        variant='body1'
        sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
      >
        UAB Pavyzdys
      </Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        Kodas 300xxxxxx
      </Typography>
    </Stack>
  }
  trailing={
    <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
      Pašalinti
    </RcSesButton>
  }
/>`}}}},j={render:c=>{const[t,a]=l.useState(!1),[r,h]=l.useState(!1);return e.jsx(y,{...c,isExpanded:t,onClick:()=>a(S=>!S),leading:e.jsx(N,{checked:t,onChange:()=>a(S=>!S),slotProps:{input:{"aria-label":"Rodyti daugiau informacijos"}},sx:{width:"1.375rem",height:"1.375rem",margin:0,padding:"0.0625rem","& svg":{width:"1.25rem",height:"1.25rem"}}}),content:e.jsxs(o,{sx:{gap:"0.25rem"},children:[e.jsx(n,{sx:{fontSize:"1rem",fontWeight:d["font-weight-heading-h4"],lineHeight:"1.375rem"},children:"Registrų centro savitarnoje"}),e.jsx(n,{variant:"body2",sx:{color:p.grey[600]},children:"Rezultatą matysite iš karto savitarnoje"}),e.jsx(n,{sx:{color:p.grey[600],fontSize:"0.8125rem",fontWeight:d["font-weight-body-caption"],lineHeight:"1.125rem"},children:"Nemokama"})]}),trailing:e.jsx(z,{label:"3 darbo dienos",variant:"neutral",size:"small",showIcon:!0,icon:e.jsx(P,{})}),expanded:e.jsxs(o,{direction:"row",sx:{alignItems:"center",gap:"0.625rem"},children:[e.jsx(W,{ariaLabel:"Gauti kopiją į el. paštą",checked:r,onChange:(S,O)=>h(O)}),e.jsxs(o,{sx:{gap:"0.25rem"},children:[e.jsx(n,{sx:{color:p.grey[900],fontSize:"0.875rem",fontWeight:d["font-weight-semibold"],lineHeight:"1.25rem"},children:"Gauti kopiją į el. paštą"}),e.jsx(n,{sx:{color:p.grey[600],fontSize:"0.875rem",fontWeight:d["font-weight-body-small"],lineHeight:"1.25rem"},children:"Bus atsiųsta į Jūsų el. paštą vardas.pavarde@gmail.com"})]})]})})},parameters:{docs:{description:{story:"`leading` is a `Radio`, `content` is 3 text lines, `trailing` holds an `RcSesBadge` and the `expanded` slot holds an `RcSesSwitch` toggle plus explanatory text."},source:{code:`const [isExpanded, setIsExpanded] = useState(false)
const [sendCopy, setSendCopy] = useState(false)

<AdvancedListItemShell
  isExpanded={isExpanded}
  onClick={() => setIsExpanded((prev) => !prev)}
  leading={
    <Radio
      checked={isExpanded}
      onChange={() => setIsExpanded((prev) => !prev)}
      slotProps={{ input: { 'aria-label': 'Rodyti daugiau informacijos' } }}
      sx={{
        width: '1.375rem',
        height: '1.375rem',
        margin: 0,
        padding: '0.0625rem',
        '& svg': { width: '1.25rem', height: '1.25rem' },
      }}
    />
  }
  content={
    <Stack sx={{ gap: '0.25rem' }}>
      <Typography
        sx={{
          fontSize: '1rem',
          fontWeight: typographyTokens['font-weight-heading-h4'],
          lineHeight: '1.375rem',
        }}
      >
        Registrų centro savitarnoje
      </Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        Rezultatą matysite iš karto savitarnoje
      </Typography>
      <Typography
        sx={{
          color: palette.grey[600],
          fontSize: '0.8125rem',
          fontWeight: typographyTokens['font-weight-body-caption'],
          lineHeight: '1.125rem',
        }}
      >
        Nemokama
      </Typography>
    </Stack>
  }
  trailing={<RcSesBadge label='3 darbo dienos' variant='neutral' size='small' showIcon icon={<ClockIcon />} />}
  expanded={
    <Stack direction='row' sx={{ alignItems: 'center', gap: '0.625rem' }}>
      <RcSesSwitch
        ariaLabel='Gauti kopiją į el. paštą'
        checked={sendCopy}
        onChange={(_, checked) => setSendCopy(checked)}
      />
      <Stack sx={{ gap: '0.25rem' }}>
        <Typography
          sx={{
            color: palette.grey[900],
            fontSize: '0.875rem',
            fontWeight: typographyTokens['font-weight-semibold'],
            lineHeight: '1.25rem',
          }}
        >
          Gauti kopiją į el. paštą
        </Typography>
        <Typography
          sx={{
            color: palette.grey[600],
            fontSize: '0.875rem',
            fontWeight: typographyTokens['font-weight-body-small'],
            lineHeight: '1.25rem',
          }}
        >
          Bus atsiųsta į Jūsų el. paštą vardas.pavarde@gmail.com
        </Typography>
      </Stack>
    </Stack>
  }
/>`}}}},X=[{value:"ak",label:"Asmens tapatybės kortelė AK12345"},{value:"pasas",label:"Pasas LT9876543"}],E={render:c=>{const[t,a]=l.useState(!0),{control:r}=_({defaultValues:{documentType:""}});return e.jsx(y,{...c,isExpanded:t,onClick:()=>a(h=>!h),leading:e.jsx(U,{checked:t,onChange:()=>a(h=>!h),slotProps:{input:{"aria-label":"Įtraukti įrašą"}}}),expanded:e.jsx(L,{id:"expandable-with-dropdown-document",control:r,name:"documentType",label:"Asmens dokumentas",options:X})})},parameters:{docs:{description:{story:"A checkbox row with a dropdown inside the `expanded` slot. Its menu is portalled to `document.body`, but React still bubbles the click. Selecting an option must leave the row expanded."},source:{code:`const [isExpanded, setIsExpanded] = useState(true)
const { control } = useForm<{ documentType: string }>({
  defaultValues: { documentType: '' },
})

<AdvancedListItemShell
  content={
    <Stack sx={{ gap: '0.5rem' }}>
      <Typography
        variant='body2'
        sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
      >
        Įrašo pavadinimas
      </Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        a.k. 3880819****
      </Typography>
    </Stack>
  }
  isExpanded={isExpanded}
  onClick={() => setIsExpanded((prev) => !prev)}
  leading={
    <RcSesSimpleCheckbox
      checked={isExpanded}
      onChange={() => setIsExpanded((prev) => !prev)}
      slotProps={{ input: { 'aria-label': 'Įtraukti įrašą' } }}
    />
  }
  expanded={
    <RcSesSelect
      id='expandable-with-dropdown-document'
      control={control}
      name='documentType'
      label='Asmens dokumentas'
      options={[
        { value: 'ak', label: 'Asmens tapatybės kortelė AK12345' },
        { value: 'pasas', label: 'Pasas LT9876543' },
      ]}
    />
  }
/>`}}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Only the required \`content\` slot is filled. \`leading\`, \`trailing\` and \`expanded\` are all omitted, so those are not rendered at all.'
      },
      source: {
        code: \`<AdvancedListItemShell
    content={
      <Stack sx={{ gap: '0.5rem' }}>
        <Typography variant='body2' sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}>
          Įrašo pavadinimas
        </Typography>
        <Typography variant='body2' sx={{ color: palette.grey[600] }}>
          a.k. 3880819****
        </Typography>
      </Stack>
    }
  />\`
      }
    }
  }
}`,...T.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'selected'
  },
  parameters: {
    docs: {
      description: {
        story: 'Same slots as \`Main\`, but \`state\` is set to \`selected\`. The shell only changes its own border/background styling — slot content is untouched.'
      },
      source: {
        code: \`<AdvancedListItemShell
    state='selected'
    content={
      <Stack sx={{ gap: '0.5rem' }}>
        <Typography
          variant='body2'
          sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
        >
          Įrašo pavadinimas
        </Typography>
        <Typography variant='body2' sx={{ color: palette.grey[600] }}>
          a.k. 3880819****
        </Typography>
      </Stack>
    }
  />\`
      }
    }
  }
}`,...u.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'disabled'
  },
  parameters: {
    docs: {
      description: {
        story: '\`state\` is set to \`disabled\`. The shell dims itself, ignores \`onClick\`, and marks its root \`inert\` so any controls rendered into the slots are also removed from the tab order and assistive tech, not just visually blocked from the mouse.'
      },
      source: {
        code: \`<AdvancedListItemShell
    state='disabled'
    content={
      <Stack sx={{ gap: '0.5rem' }}>
        <Typography
          variant='body2'
          sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
        >
          Įrašo pavadinimas
        </Typography>
        <Typography variant='body2' sx={{ color: palette.grey[600] }}>
          a.k. 3880819****
        </Typography>
      </Stack>
    }
  />\`
      }
    }
  }
}`,...v.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'error'
  },
  parameters: {
    docs: {
      description: {
        story: '\`state\` is set to \`error\`, which only swaps the border color token used by the shell. No slot content or layout changes are needed to represent this state.'
      },
      source: {
        code: \`<AdvancedListItemShell
    state='error'
    content={
      <Stack sx={{ gap: '0.5rem' }}>
        <Typography
          variant='body2'
          sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
        >
          Įrašo pavadinimas
        </Typography>
        <Typography variant='body2' sx={{ color: palette.grey[600] }}>
          a.k. 3880819****
        </Typography>
      </Stack>
    }
  />\`
      }
    }
  }
}`,...b.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    leading: <Avatar>AB</Avatar>,
    trailing: <Stack direction='row' sx={{
      gap: '0.5rem',
      alignItems: 'center'
    }}>
        <RcSesButton variant='link' startIcon={<NotePencilIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Keisti
        </RcSesButton>
        <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Pašalinti
        </RcSesButton>
      </Stack>
  },
  parameters: {
    docs: {
      description: {
        story: 'Passes plain elements directly as the \`leading\` (an avatar) and \`trailing\` (a \`Stack\` of \`RcSesButton\` link-style action buttons, the same look \`AdvancedListItem\` uses for its \`actions\` trailing type) slots.'
      },
      source: {
        code: \`<AdvancedListItemShell
    content={
      <Stack sx={{ gap: '0.5rem' }}>
        <Typography
          variant='body2'
          sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
        >
          Įrašo pavadinimas
        </Typography>
        <Typography variant='body2' sx={{ color: palette.grey[600] }}>
          a.k. 3880819****
        </Typography>
      </Stack>
    }
    leading={<Avatar>AB</Avatar>}
    trailing={
      <Stack direction='row' sx={{ gap: '0.5rem', alignItems: 'center' }}>
        <RcSesButton variant='link' startIcon={<NotePencilIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Keisti
        </RcSesButton>
        <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Pašalinti
        </RcSesButton>
      </Stack>
    }
  />\`
      }
    }
  }
}`,...I.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    container: 'row',
    leading: <Avatar>AB</Avatar>,
    trailing: <Stack direction='row' sx={{
      gap: '0.5rem',
      alignItems: 'center'
    }}>
        <RcSesButton variant='link' startIcon={<NotePencilIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Keisti
        </RcSesButton>
        <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Pašalinti
        </RcSesButton>
      </Stack>
  },
  parameters: {
    docs: {
      description: {
        story: '\`container\` is set to \`"row"\`, the flush-list-row look: no border or corner radius, just a bottom divider in the same state-driven color the \`"card"\` look uses for its border. Useful when several shells are stacked directly against each other, like rows in a table.'
      },
      source: {
        code: \`<AdvancedListItemShell
    container='row'
    content={
      <Stack sx={{ gap: '0.5rem' }}>
        <Typography
          variant='body2'
          sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
        >
          Įrašo pavadinimas
        </Typography>
        <Typography variant='body2' sx={{ color: palette.grey[600] }}>
          a.k. 3880819****
        </Typography>
      </Stack>
    }
    leading={<Avatar>AB</Avatar>}
    trailing={
      <Stack direction='row' sx={{ gap: '0.5rem', alignItems: 'center' }}>
        <RcSesButton variant='link' startIcon={<NotePencilIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Keisti
        </RcSesButton>
        <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Pašalinti
        </RcSesButton>
      </Stack>
    }
  />\`
      }
    }
  }
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    container: 'row',
    state: 'selected',
    leading: <Avatar>AB</Avatar>,
    trailing: <Stack direction='row' sx={{
      gap: '0.5rem',
      alignItems: 'center'
    }}>
        <RcSesButton variant='link' startIcon={<NotePencilIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Keisti
        </RcSesButton>
        <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Pašalinti
        </RcSesButton>
      </Stack>
  },
  parameters: {
    docs: {
      description: {
        story: '\`container\` is set to \`"row"\` and \`state\` is \`"selected"\`. Shows the row layout with selected state styling — full border in primary color and cyan background tint.'
      },
      source: {
        code: \`<AdvancedListItemShell
    container='row'
    state='selected'
    content={
      <Stack sx={{ gap: '0.5rem' }}>
        <Typography
          variant='body2'
          sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
        >
          Įrašo pavadinimas
        </Typography>
        <Typography variant='body2' sx={{ color: palette.grey[600] }}>
          a.k. 3880819****
        </Typography>
      </Stack>
    }
    leading={<Avatar>AB</Avatar>}
    trailing={
      <Stack direction='row' sx={{ gap: '0.5rem', alignItems: 'center' }}>
        <RcSesButton variant='link' startIcon={<NotePencilIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Keisti
        </RcSesButton>
        <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Pašalinti
        </RcSesButton>
      </Stack>
    }
  />\`
      }
    }
  }
}`,...w.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    container: 'row',
    state: 'error',
    leading: <Avatar>AB</Avatar>,
    trailing: <Stack direction='row' sx={{
      gap: '0.5rem',
      alignItems: 'center'
    }}>
        <RcSesButton variant='link' startIcon={<NotePencilIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Keisti
        </RcSesButton>
        <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Pašalinti
        </RcSesButton>
      </Stack>
  },
  parameters: {
    docs: {
      description: {
        story: '\`container\` is set to \`"row"\` and \`state\` is \`"error"\`. Shows the row layout with error state styling — full border in error color.'
      },
      source: {
        code: \`<AdvancedListItemShell
    container='row'
    state='error'
    content={
      <Stack sx={{ gap: '0.5rem' }}>
        <Typography
          variant='body2'
          sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
        >
          Įrašo pavadinimas
        </Typography>
        <Typography variant='body2' sx={{ color: palette.grey[600] }}>
          a.k. 3880819****
        </Typography>
      </Stack>
    }
    leading={<Avatar>AB</Avatar>}
    trailing={
      <Stack direction='row' sx={{ gap: '0.5rem', alignItems: 'center' }}>
        <RcSesButton variant='link' startIcon={<NotePencilIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Keisti
        </RcSesButton>
        <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Pašalinti
        </RcSesButton>
      </Stack>
    }
  />\`
      }
    }
  }
}`,...C.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [isExpanded, setIsExpanded] = useState(true);
    return <AdvancedListItemShell {...args} isExpanded={isExpanded} onClick={() => setIsExpanded(prev => !prev)} expanded={<Stack sx={{
      gap: '0.5rem'
    }}>
            <Typography variant='body2'>Papildoma informacija apie šį įrašą.</Typography>
            <Typography variant='body2' sx={{
        color: palette.grey[600]
      }}>
              Antra papildomos informacijos eilutė.
            </Typography>
          </Stack>} />;
  },
  args: {
    container: 'row',
    leading: <Avatar>AB</Avatar>,
    trailing: <Stack direction='row' sx={{
      gap: '0.5rem',
      alignItems: 'center'
    }}>
        <RcSesButton variant='link' startIcon={<NotePencilIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Keisti
        </RcSesButton>
        <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
          Pašalinti
        </RcSesButton>
      </Stack>
  },
  parameters: {
    docs: {
      description: {
        story: 'Combines \`container="row"\` with \`isExpanded\`/\`onClick\` to show a row-style expandable. Clicks the main row content to expand/collapse; clicking inside the expanded section does not collapse.'
      },
      source: {
        code: \`const [isExpanded, setIsExpanded] = useState(false)

<AdvancedListItemShell
  container='row'
  content={
    <Stack sx={{ gap: '0.5rem' }}>
      <Typography
        variant='body2'
        sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
      >
        Įrašo pavadinimas
      </Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        a.k. 3880819****
      </Typography>
    </Stack>
  }
  leading={<Avatar>AB</Avatar>}
  trailing={
    <Stack direction='row' sx={{ gap: '0.5rem', alignItems: 'center' }}>
      <RcSesButton variant='link' startIcon={<NotePencilIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
        Keisti
      </RcSesButton>
      <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
        Pašalinti
      </RcSesButton>
    </Stack>
  }
  isExpanded={isExpanded}
  onClick={() => setIsExpanded((prev) => !prev)}
  expanded={
    <Stack sx={{ gap: '0.5rem' }}>
      <Typography variant='body2'>Papildoma informacija apie šį įrašą.</Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        Antra papildomos informacijos eilutė.
      </Typography>
    </Stack>
  }
/>\`
      }
    }
  }
}`,...A.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [isExpanded, setIsExpanded] = useState(false);
    return <AdvancedListItemShell {...args} isExpanded={isExpanded} onClick={() => setIsExpanded(prev => !prev)} expanded={<Stack sx={{
      gap: '0.5rem'
    }}>
            <Typography variant='body2'>Papildoma informacija apie šį įrašą.</Typography>
            <Typography variant='body2' sx={{
        color: palette.grey[600]
      }}>
              Antra papildomos informacijos eilutė.
            </Typography>
          </Stack>} />;
  },
  parameters: {
    docs: {
      description: {
        story: 'Uses a custom \`render\` with local \`useState\` to own the \`isExpanded\` boolean. \`onClick\` toggles it and is wired to the root element by the shell; the \`expanded\` slot content stays the same node the whole time.'
      },
      source: {
        code: \`const [isExpanded, setIsExpanded] = useState(false)

<AdvancedListItemShell
  content={
    <Stack sx={{ gap: '0.5rem' }}>
      <Typography
        variant='body2'
        sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
      >
        Įrašo pavadinimas
      </Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        a.k. 3880819****
      </Typography>
    </Stack>
  }
  isExpanded={isExpanded}
  onClick={() => setIsExpanded((prev) => !prev)}
  expanded={
    <Stack sx={{ gap: '0.5rem' }}>
      <Typography variant='body2'>Papildoma informacija apie šį įrašą.</Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        Antra papildomos informacijos eilutė.
      </Typography>
    </Stack>
  }
/>\`
      }
    }
  }
}`,...B.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    isExpanded: true,
    expanded: <Stack sx={{
      gap: '0.5rem'
    }}>
        <Typography variant='body2'>Papildoma informacija apie šį įrašą.</Typography>
        <Typography variant='body2' sx={{
        color: palette.grey[600]
      }}>
          Antra papildomos informacijos eilutė.
        </Typography>
      </Stack>
  },
  parameters: {
    docs: {
      description: {
        story: 'Same \`expanded\` slot content as \`Expandable\`, but with \`isExpanded\` set to \`true\` directly in \`args\` instead of via local state, so the story renders open from the first paint — used as the visual-regression baseline for the expanded state.'
      },
      source: {
        code: \`<AdvancedListItemShell
  content={
    <Stack sx={{ gap: '0.5rem' }}>
      <Typography
        variant='body2'
        sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
      >
        Įrašo pavadinimas
      </Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        a.k. 3880819****
      </Typography>
    </Stack>
  }
  isExpanded
  expanded={
    <Stack sx={{ gap: '0.5rem' }}>
      <Typography variant='body2'>Papildoma informacija apie šį įrašą.</Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        Antra papildomos informacijos eilutė.
      </Typography>
    </Stack>
  }
/>\`
      }
    }
  }
}`,...m.parameters?.docs?.source},description:{story:`Renders already expanded (no click needed) so the visual regression suite,
which only screenshots each story's initial render, gets a baseline of the
expanded open state.`,...m.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [selected, setSelected] = useState(false);
    return <AdvancedListItemShell {...args} state={selected ? 'selected' : 'rest'} onClick={() => setSelected(prev => !prev)} leading={<Radio checked={selected} onChange={() => setSelected(prev => !prev)} slotProps={{
      input: {
        'aria-label': 'Pažymėti elementą'
      }
    }} sx={{
      width: '1.375rem',
      height: '1.375rem',
      margin: 0,
      padding: '0.0625rem',
      '& svg': {
        width: '1.25rem',
        height: '1.25rem'
      }
    }} />} trailing={<RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
            Pašalinti
          </RcSesButton>} />;
  },
  parameters: {
    docs: {
      description: {
        story: '\`leading\` is a \`Radio\`, \`content\` is a title + subtitle, and \`trailing\` has an action.'
      },
      source: {
        code: \`const [selected, setSelected] = useState(false)

<AdvancedListItemShell
  state={selected ? 'selected' : 'rest'}
  onClick={() => setSelected((prev) => !prev)}
  leading={
    <Radio
      checked={selected}
      onChange={() => setSelected((prev) => !prev)}
      slotProps={{ input: { 'aria-label': 'Pažymėti elementą' } }}
      sx={{
        width: '1.375rem',
        height: '1.375rem',
        margin: 0,
        padding: '0.0625rem',
        '& svg': { width: '1.25rem', height: '1.25rem' },
      }}
    />
  }
  content={
    <Stack sx={{ gap: '0.4375rem' }}>
      <Typography
        variant='body1'
        sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
      >
        UAB Pavyzdys
      </Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        Kodas 300xxxxxx
      </Typography>
    </Stack>
  }
  trailing={
    <RcSesButton variant='link' startIcon={<TrashIcon size={20} />} onClick={() => {}} sx={ACTION_BUTTON_SX}>
      Pašalinti
    </RcSesButton>
  }
/>\`
      }
    }
  }
}`,...R.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [sendCopy, setSendCopy] = useState(false);
    return <AdvancedListItemShell {...args} isExpanded={isExpanded} onClick={() => setIsExpanded(prev => !prev)} leading={<Radio checked={isExpanded} onChange={() => setIsExpanded(prev => !prev)} slotProps={{
      input: {
        'aria-label': 'Rodyti daugiau informacijos'
      }
    }} sx={{
      width: '1.375rem',
      height: '1.375rem',
      margin: 0,
      padding: '0.0625rem',
      '& svg': {
        width: '1.25rem',
        height: '1.25rem'
      }
    }} />} content={<Stack sx={{
      gap: '0.25rem'
    }}>
            <Typography sx={{
        fontSize: '1rem',
        fontWeight: typographyTokens['font-weight-heading-h4'],
        lineHeight: '1.375rem'
      }}>
              Registrų centro savitarnoje
            </Typography>
            <Typography variant='body2' sx={{
        color: palette.grey[600]
      }}>
              Rezultatą matysite iš karto savitarnoje
            </Typography>
            <Typography sx={{
        color: palette.grey[600],
        fontSize: '0.8125rem',
        fontWeight: typographyTokens['font-weight-body-caption'],
        lineHeight: '1.125rem'
      }}>
              Nemokama
            </Typography>
          </Stack>} trailing={<RcSesBadge label='3 darbo dienos' variant='neutral' size='small' showIcon icon={<ClockIcon />} />} expanded={<Stack direction='row' sx={{
      alignItems: 'center',
      gap: '0.625rem'
    }}>
            <RcSesSwitch ariaLabel='Gauti kopiją į el. paštą' checked={sendCopy} onChange={(_, checked) => setSendCopy(checked)} />
            <Stack sx={{
        gap: '0.25rem'
      }}>
              <Typography sx={{
          color: palette.grey[900],
          fontSize: '0.875rem',
          fontWeight: typographyTokens['font-weight-semibold'],
          lineHeight: '1.25rem'
        }}>
                Gauti kopiją į el. paštą
              </Typography>
              <Typography sx={{
          color: palette.grey[600],
          fontSize: '0.875rem',
          fontWeight: typographyTokens['font-weight-body-small'],
          lineHeight: '1.25rem'
        }}>
                Bus atsiųsta į Jūsų el. paštą vardas.pavarde@gmail.com
              </Typography>
            </Stack>
          </Stack>} />;
  },
  parameters: {
    docs: {
      description: {
        story: '\`leading\` is a \`Radio\`, \`content\` is 3 text lines, \`trailing\` holds an \`RcSesBadge\` and the \`expanded\` slot holds an \`RcSesSwitch\` toggle plus explanatory text.'
      },
      source: {
        code: \`const [isExpanded, setIsExpanded] = useState(false)
const [sendCopy, setSendCopy] = useState(false)

<AdvancedListItemShell
  isExpanded={isExpanded}
  onClick={() => setIsExpanded((prev) => !prev)}
  leading={
    <Radio
      checked={isExpanded}
      onChange={() => setIsExpanded((prev) => !prev)}
      slotProps={{ input: { 'aria-label': 'Rodyti daugiau informacijos' } }}
      sx={{
        width: '1.375rem',
        height: '1.375rem',
        margin: 0,
        padding: '0.0625rem',
        '& svg': { width: '1.25rem', height: '1.25rem' },
      }}
    />
  }
  content={
    <Stack sx={{ gap: '0.25rem' }}>
      <Typography
        sx={{
          fontSize: '1rem',
          fontWeight: typographyTokens['font-weight-heading-h4'],
          lineHeight: '1.375rem',
        }}
      >
        Registrų centro savitarnoje
      </Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        Rezultatą matysite iš karto savitarnoje
      </Typography>
      <Typography
        sx={{
          color: palette.grey[600],
          fontSize: '0.8125rem',
          fontWeight: typographyTokens['font-weight-body-caption'],
          lineHeight: '1.125rem',
        }}
      >
        Nemokama
      </Typography>
    </Stack>
  }
  trailing={<RcSesBadge label='3 darbo dienos' variant='neutral' size='small' showIcon icon={<ClockIcon />} />}
  expanded={
    <Stack direction='row' sx={{ alignItems: 'center', gap: '0.625rem' }}>
      <RcSesSwitch
        ariaLabel='Gauti kopiją į el. paštą'
        checked={sendCopy}
        onChange={(_, checked) => setSendCopy(checked)}
      />
      <Stack sx={{ gap: '0.25rem' }}>
        <Typography
          sx={{
            color: palette.grey[900],
            fontSize: '0.875rem',
            fontWeight: typographyTokens['font-weight-semibold'],
            lineHeight: '1.25rem',
          }}
        >
          Gauti kopiją į el. paštą
        </Typography>
        <Typography
          sx={{
            color: palette.grey[600],
            fontSize: '0.875rem',
            fontWeight: typographyTokens['font-weight-body-small'],
            lineHeight: '1.25rem',
          }}
        >
          Bus atsiųsta į Jūsų el. paštą vardas.pavarde@gmail.com
        </Typography>
      </Stack>
    </Stack>
  }
/>\`
      }
    }
  }
}`,...j.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [isExpanded, setIsExpanded] = useState(true);
    const {
      control
    } = useForm<{
      documentType: string;
    }>({
      defaultValues: {
        documentType: ''
      }
    });
    return <AdvancedListItemShell {...args} isExpanded={isExpanded} onClick={() => setIsExpanded(prev => !prev)} leading={<RcSesSimpleCheckbox checked={isExpanded} onChange={() => setIsExpanded(prev => !prev)} slotProps={{
      input: {
        'aria-label': 'Įtraukti įrašą'
      }
    }} />} expanded={<RcSesSelect id='expandable-with-dropdown-document' control={control} name='documentType' label='Asmens dokumentas' options={DOCUMENT_OPTIONS} />} />;
  },
  parameters: {
    docs: {
      description: {
        story: 'A checkbox row with a dropdown inside the \`expanded\` slot. Its menu is portalled to \`document.body\`, but React still bubbles the click. Selecting an option must leave the row expanded.'
      },
      source: {
        code: \`const [isExpanded, setIsExpanded] = useState(true)
const { control } = useForm<{ documentType: string }>({
  defaultValues: { documentType: '' },
})

<AdvancedListItemShell
  content={
    <Stack sx={{ gap: '0.5rem' }}>
      <Typography
        variant='body2'
        sx={{ fontWeight: typographyTokens['font-weight-semibold'] }}
      >
        Įrašo pavadinimas
      </Typography>
      <Typography variant='body2' sx={{ color: palette.grey[600] }}>
        a.k. 3880819****
      </Typography>
    </Stack>
  }
  isExpanded={isExpanded}
  onClick={() => setIsExpanded((prev) => !prev)}
  leading={
    <RcSesSimpleCheckbox
      checked={isExpanded}
      onChange={() => setIsExpanded((prev) => !prev)}
      slotProps={{ input: { 'aria-label': 'Įtraukti įrašą' } }}
    />
  }
  expanded={
    <RcSesSelect
      id='expandable-with-dropdown-document'
      control={control}
      name='documentType'
      label='Asmens dokumentas'
      options={[
        { value: 'ak', label: 'Asmens tapatybės kortelė AK12345' },
        { value: 'pasas', label: 'Pasas LT9876543' },
      ]}
    />
  }
/>\`
      }
    }
  }
}`,...E.parameters?.docs?.source}}};const kn=["Main","Selected","Disabled","ErrorState","WithLeadingAndTrailing","RowContainer","RowContainerSelected","RowContainerError","RowContainerExpandable","Expandable","ExpandedOpen","RadioSelectionWithActions","ExpandableWithRadioAndSwitch","ExpandableWithDropdown"];export{v as Disabled,b as ErrorState,B as Expandable,E as ExpandableWithDropdown,j as ExpandableWithRadioAndSwitch,m as ExpandedOpen,T as Main,R as RadioSelectionWithActions,f as RowContainer,C as RowContainerError,A as RowContainerExpandable,w as RowContainerSelected,u as Selected,I as WithLeadingAndTrailing,kn as __namedExportsOrder,xn as default};
//# sourceMappingURL=AdvancedListItemShell.stories-B7ImN-Pl.js.map
