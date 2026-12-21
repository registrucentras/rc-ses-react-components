import{l as f,j as e,T as d,i as T,d as a,c as t}from"./iframe-CUH4-vPc.js";import{c as k}from"./tokenTheme-AhvTKFiG.js";import{S as h}from"./Stack-DNyeGmI8.js";import{T as r}from"./Typography-crAqGmWf.js";import{B as l}from"./Box-BcG2932j.js";import{B as P}from"./Button-XHq9wHMG.js";import{T as x}from"./TextField-BIM3o-R8.js";import{M as m}from"./MenuItem-ChqypsVY.js";import{P as S}from"./Popover-Cr_F-I7Q.js";import{M as j}from"./Select-Cu6jriLn.js";import{D as w}from"./Dialog-DjUx2Hr4.js";import{D as C}from"./DialogTitle-DEDAk5V9.js";import{S as E}from"./Snackbar-18fIr9jF.js";import{P as g}from"./Paper-BRHv91O_.js";import{A as M}from"./Autocomplete-BYbg3fb6.js";import"./preload-helper-PPVm8Dsz.js";import"./styled-MQeVjdhV.js";import"./useThemeProps-tRdDchnY.js";import"./getThemeProps-Dghs2kSw.js";import"./memoTheme-Bg3EzcWI.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./ButtonBase-Cc90dGkI.js";import"./useTheme-KGzLz_j5.js";import"./useTimeout-CVlIIPhp.js";import"./useReducedMotion-DYYR4bbv.js";import"./useForkRef-XPczw0Vf.js";import"./CircularProgress-CaGJelDB.js";import"./useSlot-5X2pUg1v.js";import"./mergeSlotProps-B-r2pQns.js";import"./OutlinedInput-CEiPHI2O.js";import"./useFormControl-DMc1CrfD.js";import"./FormControl-DwZpTAp-.js";import"./isMuiElement-Dko1OQQq.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-BQgAPKnO.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./FormLabel-DGZszZ1E.js";import"./FormHelperText-COrH4MuQ.js";import"./List-DwYXaP0l.js";import"./MenuList-C8SplGXW.js";import"./useRovingTabIndex-BhNr9L2A.js";import"./setRef-CQn2LYBI.js";import"./contains-DSD8CO72.js";import"./getScrollbarSize-CaCM53D3.js";import"./listItemTextClasses-CbyehWdQ.js";import"./dividerClasses-BusXqZ0M.js";import"./mergeSlotProps-CyH3kn4S.js";import"./Grow-BQMmWdGB.js";import"./Transition-DCDRe8ER.js";import"./getReactElementRef-DCrcUl2y.js";import"./Modal-Oj_9bAxz.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DyLTMTEx.js";import"./index-DccI1Iiw.js";import"./index-8i0tVsfB.js";import"./Fade-C93SKM0X.js";import"./useSlotProps-DGR4dnCP.js";import"./useControlled-Bh641gIe.js";import"./createSvgIcon-Dnt3192c.js";import"./dialogTitleClasses-BUJMfYqj.js";import"./ClickAwayListener-DWuVQ0yF.js";import"./Close-BSVsPqY0.js";import"./Popper-CMeE5NR1.js";import"./Chip-DewVcpd0.js";import"./IconButton-9yEuVDJ2.js";const b=k(),He={title:"Fixtures/Foundations/Effects",tags:["!dev"],parameters:{layout:"padded"}},i={render:()=>e.jsx(d,{theme:b,children:e.jsxs(h,{spacing:3,sx:{p:2},children:[e.jsx(r,{variant:"h2",children:"Elevation and focus rings"}),e.jsx(r,{children:"Elevation tokens are selected by component role. Numeric MUI shadows stay unchanged."}),e.jsx(l,{sx:{display:"flex",flexWrap:"wrap",gap:3},children:["sm","md","lg"].map(o=>e.jsxs(g,{elevation:0,"data-testid":`elevation-${o}`,sx:{p:3,borderRadius:"1rem",bgcolor:t["surface-base"],boxShadow:a[`elevation-${o}`]},children:["Elevation/",o]},o))}),e.jsx(r,{children:"Focus references and Tab specimens. Component rebinding belongs to phase 2."}),["default","error"].map(o=>e.jsxs(l,{sx:{display:"flex",flexWrap:"wrap",gap:3},children:[e.jsxs(l,{"data-testid":`focus-reference-${o}`,sx:{boxShadow:a[`focus-ring-${o}`],p:2,borderRadius:"0.375rem",border:"1px solid",borderColor:t[o==="default"?"border-focus":"border-strong"],bgcolor:t["surface-base"]},children:["Focus-ring/",o]}),e.jsxs(l,{component:"button",type:"button","data-testid":`focus-${o}`,sx:{p:2,border:"1px solid",borderColor:t[o==="default"?"border-focus":"border-strong"],borderRadius:"0.375rem",bgcolor:t["surface-base"],color:"text.primary",boxShadow:a["elevation-md"],"&:focus-visible":{outline:"none",boxShadow:`${a["elevation-md"]}, ${a[`focus-ring-${o}`]}`}},children:["Tab: ",o," ring with elevation"]})]},o)),e.jsx(M,{"data-testid":"effects-autocomplete",options:["Elevation/md popup"],renderInput:o=>e.jsx(x,{...o,label:"Autocomplete popup uses md"})})]})})},c={tags:["no-snapshot"],render:function(){const[p,s]=f.useState(null),[u,v]=f.useState(null);return e.jsx(d,{theme:b,children:e.jsxs(h,{spacing:3,sx:{p:2},children:[e.jsx(r,{variant:"h2",children:"Elevation by component role"}),e.jsx(r,{children:"Popover, Menu and Select use md; Dialog and SnackbarContent use lg. Escape closes each specimen."}),e.jsx(l,{sx:{display:"flex",flexWrap:"wrap",gap:2},children:["popover","menu","dialog","snackbar"].map(n=>e.jsxs(P,{onClick:y=>{v(y.currentTarget),s(n)},children:["Open ",n]},n))}),e.jsxs(x,{select:!0,label:"Role select",defaultValue:"one",slotProps:{select:{MenuProps:{slotProps:{paper:{className:"effects-role-select"}}}}},children:[e.jsx(m,{value:"one",children:"Select dropdown: md"}),e.jsx(m,{value:"two",children:"Second option"})]}),e.jsx(S,{open:p==="popover",anchorEl:u,onClose:()=>s(null),slotProps:{paper:{className:"effects-role-popover"}},children:e.jsx(r,{children:"Popover: md"})}),e.jsx(j,{open:p==="menu",anchorEl:u,onClose:()=>s(null),slotProps:{paper:{className:"effects-role-menu"}},children:e.jsx(m,{children:"Menu: md"})}),e.jsx(w,{open:p==="dialog",onClose:()=>s(null),slotProps:{paper:{className:"effects-role-dialog"}},children:e.jsx(C,{children:"Dialog: lg"})}),e.jsx(E,{open:p==="snackbar",message:"SnackbarContent: lg",onClose:()=>s(null),slotProps:{content:{className:"effects-role-snackbar"}}}),e.jsx(r,{children:"Legacy shadows below are references for missing-token fallbacks."}),e.jsx(d,{theme:T,children:[8,24,6].map(n=>e.jsxs(g,{elevation:n,"data-testid":`legacy-shadow-${n}`,sx:{p:2},children:["Legacy elevation ",n]},n))})]})})}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <ThemeProvider theme={tokenTheme}>
      <Stack spacing={3} sx={{
      p: 2
    }}>
        <Typography variant='h2'>Elevation and focus rings</Typography>
        <Typography>
          Elevation tokens are selected by component role. Numeric MUI shadows stay
          unchanged.
        </Typography>
        <Box sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 3
      }}>
          {(['sm', 'md', 'lg'] as const).map(role => <Paper key={role} elevation={0} data-testid={\`elevation-\${role}\`} sx={{
          p: 3,
          borderRadius: '1rem',
          bgcolor: colorTokens['surface-base'],
          boxShadow: effectTokens[\`elevation-\${role}\`]
        }}>
              Elevation/{role}
            </Paper>)}
        </Box>
        <Typography>
          Focus references and Tab specimens. Component rebinding belongs to phase 2.
        </Typography>
        {(['default', 'error'] as const).map(role => <Box key={role} sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 3
      }}>
            <Box data-testid={\`focus-reference-\${role}\`} sx={{
          boxShadow: effectTokens[\`focus-ring-\${role}\`],
          p: 2,
          borderRadius: '0.375rem',
          border: '1px solid',
          borderColor: colorTokens[role === 'default' ? 'border-focus' : 'border-strong'],
          bgcolor: colorTokens['surface-base']
        }}>
              Focus-ring/{role}
            </Box>
            <Box component='button' type='button' data-testid={\`focus-\${role}\`} sx={{
          p: 2,
          border: '1px solid',
          borderColor: colorTokens[role === 'default' ? 'border-focus' : 'border-strong'],
          borderRadius: '0.375rem',
          bgcolor: colorTokens['surface-base'],
          color: 'text.primary',
          boxShadow: effectTokens['elevation-md'],
          '&:focus-visible': {
            outline: 'none',
            boxShadow: \`\${effectTokens['elevation-md']}, \${effectTokens[\`focus-ring-\${role}\`]}\`
          }
        }}>
              Tab: {role} ring with elevation
            </Box>
          </Box>)}
        <Autocomplete data-testid='effects-autocomplete' options={['Elevation/md popup']} renderInput={params => <TextField {...params} label='Autocomplete popup uses md' />} />
      </Stack>
    </ThemeProvider>
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  tags: ['no-snapshot'],
  render: function Render() {
    const [overlay, setOverlay] = useState<'popover' | 'menu' | 'dialog' | 'snackbar' | null>(null);
    const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
    return <ThemeProvider theme={tokenTheme}>
        <Stack spacing={3} sx={{
        p: 2
      }}>
          <Typography variant='h2'>Elevation by component role</Typography>
          <Typography>
            Popover, Menu and Select use md; Dialog and SnackbarContent use lg. Escape
            closes each specimen.
          </Typography>
          <Box sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2
        }}>
            {(['popover', 'menu', 'dialog', 'snackbar'] as const).map(role => <Button key={role} onClick={event => {
            setAnchor(event.currentTarget);
            setOverlay(role);
          }}>
                Open {role}
              </Button>)}
          </Box>
          <TextField select label='Role select' defaultValue='one' slotProps={{
          select: {
            MenuProps: {
              slotProps: {
                paper: {
                  className: 'effects-role-select'
                }
              }
            }
          }
        }}>
            <MenuItem value='one'>Select dropdown: md</MenuItem>
            <MenuItem value='two'>Second option</MenuItem>
          </TextField>
          <Popover open={overlay === 'popover'} anchorEl={anchor} onClose={() => setOverlay(null)} slotProps={{
          paper: {
            className: 'effects-role-popover'
          }
        }}>
            <Typography>Popover: md</Typography>
          </Popover>
          <Menu open={overlay === 'menu'} anchorEl={anchor} onClose={() => setOverlay(null)} slotProps={{
          paper: {
            className: 'effects-role-menu'
          }
        }}>
            <MenuItem>Menu: md</MenuItem>
          </Menu>
          <Dialog open={overlay === 'dialog'} onClose={() => setOverlay(null)} slotProps={{
          paper: {
            className: 'effects-role-dialog'
          }
        }}>
            <DialogTitle>Dialog: lg</DialogTitle>
          </Dialog>
          <Snackbar open={overlay === 'snackbar'} message='SnackbarContent: lg' onClose={() => setOverlay(null)} slotProps={{
          content: {
            className: 'effects-role-snackbar'
          }
        }} />
          <Typography>
            Legacy shadows below are references for missing-token fallbacks.
          </Typography>
          <ThemeProvider theme={legacyTheme}>
            {([8, 24, 6] as const).map(level => <Paper key={level} elevation={level} data-testid={\`legacy-shadow-\${level}\`} sx={{
            p: 2
          }}>
                Legacy elevation {level}
              </Paper>)}
          </ThemeProvider>
        </Stack>
      </ThemeProvider>;
  }
}`,...c.parameters?.docs?.source}}};const qe=["Overview","ComponentRoles"];export{c as ComponentRoles,i as Overview,qe as __namedExportsOrder,He as default};
//# sourceMappingURL=Effects.stories-DJVI__UN.js.map
