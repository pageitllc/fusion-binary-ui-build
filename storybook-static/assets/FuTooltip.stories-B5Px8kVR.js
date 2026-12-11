import{r as v,o as x}from"./iframe-CVabYZiE.js";import{_ as t}from"./FuTooltip-Cqj9JEvw.js";import{F as h}from"./FusionBadge-BDD070p6.js";import{F as u}from"./FusionButton-CxWJRBpJ.js";import{F}from"./FusionActionButton-BAWz6HCf.js";import{F as y}from"./FusionModal--Mp3oVvL.js";import{F as T}from"./FuAvatar-CxuV1L_b.js";import{B as w,I as k,U as B,S as A,L as S}from"./underline-D9yRRJoR.js";import{L as z}from"./list-r9XI7a6p.js";import{C as L}from"./clock-Btp9-nDU.js";import"./preload-helper-Ct5FWWRu.js";import"./floating-ui.dom-Bko5kdKq.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./x-65-xAIEe.js";import"./createLucideIcon-D2oPzTSn.js";const q={title:"Fusion/Overlays/FuTooltip",component:t,tags:["autodocs"],parameters:{docs:{description:{component:`
**FuTooltip** wraps any element and gives it a tooltip: a badge, an icon, a list cell, a disabled button.

- Renders the child **as it is** (no extra element), so layouts don't change. It adds a span only for plain text, several children, or a **disabled** control (which sends no events): that span is focusable, so "why is this disabled?" works by keyboard too.
- **Positioning** with Floating UI: \`placement\` is a preference; it **flips** and **shifts** to stay 8px inside the screen, the **arrow** follows the element, and it's teleported to \`body\` so tables, drawers and modals never clip it. It follows scroll and resize while open.
- **Timing**: opens after 400ms, closes after 100ms; once one has opened, the next opens at once (300ms, page-wide). Keyboard focus opens it at once; a mouse click doesn't. No tooltip on touch.
- \`overflow-only\`: opens only when the text is cut off (ellipsis or line clamp), on the child or an element inside it marked \`data-fu-truncate\`.
- **Accessibility**: \`role="tooltip"\`, \`aria-describedby\` on the child while open (existing ids kept), Esc closes it (without closing the modal underneath), the pointer can move onto it.
- **Theming**: \`--fu-tooltip-bg\` and \`--fu-tooltip-text\` (light and dark follow the theme).

FusionButton's and FusionActionButton's \`tooltip\` prop, the sidebar navigation and FusionPillSelect's \`disabledReason\` all use it.

\`\`\`vue
<FuTooltip content="Archived projects are hidden from the list">
  <FusionBadge text="Archived" />
</FuTooltip>

<FuTooltip :content="row.name" overflow-only>
  <span class="cell-ellipsis">{{ row.name }}</span>
</FuTooltip>
\`\`\`
`}}},argTypes:{placement:{control:"select",options:["top","top-start","top-end","bottom","bottom-start","bottom-end","left","left-start","left-end","right","right-start","right-end"]}}},o={args:{content:"Archived projects are hidden from the list",placement:"top"},render:e=>({components:{FuTooltip:t,FusionBadge:h},setup:()=>({args:e}),template:'<div style="padding:60px"><FuTooltip v-bind="args"><FusionBadge text="Archived" variant="subtle" /></FuTooltip></div>'})},E=[["top-start","top","top-end"],["left-start","left","left-end"],["right-start","right","right-end"],["bottom-start","bottom","bottom-end"]],n={name:"All placements",render:()=>({components:{FuTooltip:t,FusionButton:u},setup:()=>({PLACEMENTS:E}),template:`
<div style="display:grid;grid-template-columns:repeat(3,auto);gap:12px;justify-content:center;padding:120px 160px">
  <template v-for="row in PLACEMENTS" :key="row[0]">
    <FuTooltip v-for="p in row" :key="p" :content="'Placement: ' + p" :placement="p" :open-delay="0">
      <FusionButton :text="p" variant="outline" size="sm" />
    </FuTooltip>
  </template>
</div>`})},i={name:"Near the edges",parameters:{layout:"fullscreen"},render:()=>({components:{FuTooltip:t,FusionButton:u},template:`
<div style="position:relative;height:100vh;min-height:320px">
  <FuTooltip content="Asked for top: flipped below and shifted right" placement="top"><FusionButton text="Top left" size="sm" variant="outline" style="position:absolute;top:4px;left:4px" /></FuTooltip>
  <FuTooltip content="Asked for top: flipped below and shifted left" placement="top"><FusionButton text="Top right" size="sm" variant="outline" style="position:absolute;top:4px;right:4px" /></FuTooltip>
  <FuTooltip content="Asked for left: flipped to the right" placement="left"><FusionButton text="Bottom left" size="sm" variant="outline" style="position:absolute;bottom:4px;left:4px" /></FuTooltip>
  <FuTooltip content="Asked for bottom: flipped above and shifted left" placement="bottom"><FusionButton text="Bottom right" size="sm" variant="outline" style="position:absolute;bottom:4px;right:4px" /></FuTooltip>
</div>`})},a={name:"Inside a scrolling box and a modal",render:()=>({components:{FuTooltip:t,FusionButton:u,FusionModal:y,FusionBadge:h},setup(){return{open:v(!1)}},template:`
<div style="display:flex;gap:32px;align-items:flex-start;padding:24px">
  <div style="width:220px;height:140px;overflow:auto;border:1px solid var(--fu-border);border-radius:8px;padding:8px">
    <div v-for="n in 12" :key="n" style="padding:4px 0">
      <FuTooltip :content="'Row ' + n + ': overflow: hidden and scrolling don\\'t clip it'"><FusionBadge :text="'Row ' + n" variant="subtle" size="sm" /></FuTooltip>
    </div>
  </div>
  <FusionButton text="Open modal" @click="open = true" />
  <FusionModal :isVisible="open" title="A modal" @close="open = false">
    <p style="margin:0 0 12px">Press Esc while the tooltip is open: only the tooltip closes.</p>
    <FuTooltip content="Inside the modal, above its edges"><FusionButton text="Hover or focus me" variant="outline" /></FuTooltip>
    <template #footer><FusionButton text="Close" variant="outline" @click="open = false" /></template>
  </FusionModal>
</div>`})},s={name:"Disabled button",render:()=>({components:{FuTooltip:t,FusionButton:u},template:`
<div style="display:flex;gap:12px;padding:60px">
  <FuTooltip content="Only the workspace owner can delete it">
    <FusionButton text="Delete workspace" variant="danger" disabled />
  </FuTooltip>
  <FusionButton text="With the tooltip prop" variant="outline" disabled tooltip="Saving is off while you're offline" />
</div>`})},l={name:"overflow-only",render:()=>({components:{FuTooltip:t},setup:()=>({names:["Northwind Coffee: brand refresh, website and launch campaign","Acme Ltd"]}),template:`
<div style="width:180px;padding:40px;display:flex;flex-direction:column;gap:8px">
  <FuTooltip v-for="n in names" :key="n" :content="n" overflow-only>
    <span style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;border:1px solid var(--fu-border);border-radius:6px;padding:4px 8px">{{ n }}</span>
  </FuTooltip>
</div>`})},r={name:"Rich content",render:()=>({components:{FuTooltip:t,FuAvatar:T},template:`
<div style="padding:60px">
  <FuTooltip placement="right">
    <FuAvatar name="Amara Okafor" size="md" />
    <template #content><strong>Amara Okafor</strong><br />amara@northwind.example</template>
  </FuTooltip>
</div>`})},p={name:"Long text",render:()=>({components:{FuTooltip:t,FusionBadge:h},template:`
<div style="padding:100px 60px">
  <FuTooltip content="Billable time is charged to the client at the rate on the budget service the time was booked to. Non-billable time still counts towards the budget's hours.">
    <FusionBadge text="Billable" variant="subtle" />
  </FuTooltip>
</div>`})},d={render:()=>({components:{FusionActionButton:F,FuTooltip:t,Clock:L},setup:()=>({tools:[{icon:w,label:"Bold"},{icon:k,label:"Italic"},{icon:B,label:"Underline"},{icon:A,label:"Strikethrough"},{icon:S,label:"Link"},{icon:z,label:"Bullet list"}]}),template:`
<div style="display:flex;gap:4px;align-items:center;padding:60px">
  <FusionActionButton v-for="t in tools" :key="t.label" :icon="t.icon" :tooltip="t.label" size="sm" variant="ghost" />
  <FuTooltip content="Billable time"><Clock :size="16" aria-label="Billable time" style="margin-left:8px" /></FuTooltip>
</div>`})},c={name:"Dark mode",render:()=>({components:{FuTooltip:t,FusionButton:u,FusionBadge:h},setup(){const e=document.documentElement,g=e.getAttribute("data-theme"),m=v(!0),f=()=>e.setAttribute("data-theme",m.value?"dark":"light");f();const b=()=>{m.value=!m.value,f()};return x(()=>g?e.setAttribute("data-theme",g):e.removeAttribute("data-theme")),{dark:m,toggle:b}},template:`
<div style="padding:60px;display:flex;gap:16px;align-items:center;background:var(--fu-content-body);color:var(--fu-color-text);border-radius:12px">
  <FusionButton :text="dark ? 'Switch to light' : 'Switch to dark'" variant="outline" size="sm" @click="toggle" />
  <FuTooltip content="Uses --fu-tooltip-bg and --fu-tooltip-text"><FusionBadge text="Hover me" variant="subtle" /></FuTooltip>
</div>`})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    content: "Archived projects are hidden from the list",
    placement: "top"
  },
  render: args => ({
    components: {
      FuTooltip,
      FusionBadge
    },
    setup: () => ({
      args
    }),
    template: \`<div style="padding:60px"><FuTooltip v-bind="args"><FusionBadge text="Archived" variant="subtle" /></FuTooltip></div>\`
  })
}`,...o.parameters?.docs?.source},description:{story:"1. A badge that explains itself.",...o.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "All placements",
  render: () => ({
    components: {
      FuTooltip,
      FusionButton
    },
    setup: () => ({
      PLACEMENTS
    }),
    template: \`
<div style="display:grid;grid-template-columns:repeat(3,auto);gap:12px;justify-content:center;padding:120px 160px">
  <template v-for="row in PLACEMENTS" :key="row[0]">
    <FuTooltip v-for="p in row" :key="p" :content="'Placement: ' + p" :placement="p" :open-delay="0">
      <FusionButton :text="p" variant="outline" size="sm" />
    </FuTooltip>
  </template>
</div>\`
  })
}`,...n.parameters?.docs?.source},description:{story:"2. Every placement around a box.",...n.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Near the edges",
  parameters: {
    layout: "fullscreen"
  },
  render: () => ({
    components: {
      FuTooltip,
      FusionButton
    },
    template: \`
<div style="position:relative;height:100vh;min-height:320px">
  <FuTooltip content="Asked for top: flipped below and shifted right" placement="top"><FusionButton text="Top left" size="sm" variant="outline" style="position:absolute;top:4px;left:4px" /></FuTooltip>
  <FuTooltip content="Asked for top: flipped below and shifted left" placement="top"><FusionButton text="Top right" size="sm" variant="outline" style="position:absolute;top:4px;right:4px" /></FuTooltip>
  <FuTooltip content="Asked for left: flipped to the right" placement="left"><FusionButton text="Bottom left" size="sm" variant="outline" style="position:absolute;bottom:4px;left:4px" /></FuTooltip>
  <FuTooltip content="Asked for bottom: flipped above and shifted left" placement="bottom"><FusionButton text="Bottom right" size="sm" variant="outline" style="position:absolute;bottom:4px;right:4px" /></FuTooltip>
</div>\`
  })
}`,...i.parameters?.docs?.source},description:{story:"3. Near the edges: it flips and shifts to stay on screen, and the arrow keeps pointing at the element.",...i.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "Inside a scrolling box and a modal",
  render: () => ({
    components: {
      FuTooltip,
      FusionButton,
      FusionModal,
      FusionBadge
    },
    setup() {
      const open = ref(false);
      return {
        open
      };
    },
    template: \`
<div style="display:flex;gap:32px;align-items:flex-start;padding:24px">
  <div style="width:220px;height:140px;overflow:auto;border:1px solid var(--fu-border);border-radius:8px;padding:8px">
    <div v-for="n in 12" :key="n" style="padding:4px 0">
      <FuTooltip :content="'Row ' + n + ': overflow: hidden and scrolling don\\\\'t clip it'"><FusionBadge :text="'Row ' + n" variant="subtle" size="sm" /></FuTooltip>
    </div>
  </div>
  <FusionButton text="Open modal" @click="open = true" />
  <FusionModal :isVisible="open" title="A modal" @close="open = false">
    <p style="margin:0 0 12px">Press Esc while the tooltip is open: only the tooltip closes.</p>
    <FuTooltip content="Inside the modal, above its edges"><FusionButton text="Hover or focus me" variant="outline" /></FuTooltip>
    <template #footer><FusionButton text="Close" variant="outline" @click="open = false" /></template>
  </FusionModal>
</div>\`
  })
}`,...a.parameters?.docs?.source},description:{story:"4. Inside a scrolling box and inside a modal: never clipped.",...a.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Disabled button",
  render: () => ({
    components: {
      FuTooltip,
      FusionButton
    },
    template: \`
<div style="display:flex;gap:12px;padding:60px">
  <FuTooltip content="Only the workspace owner can delete it">
    <FusionButton text="Delete workspace" variant="danger" disabled />
  </FuTooltip>
  <FusionButton text="With the tooltip prop" variant="outline" disabled tooltip="Saving is off while you're offline" />
</div>\`
  })
}`,...s.parameters?.docs?.source},description:{story:"5. A disabled button still says why, on hover and on keyboard focus.",...s.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "overflow-only",
  render: () => ({
    components: {
      FuTooltip
    },
    setup: () => ({
      names: ["Northwind Coffee: brand refresh, website and launch campaign", "Acme Ltd"]
    }),
    template: \`
<div style="width:180px;padding:40px;display:flex;flex-direction:column;gap:8px">
  <FuTooltip v-for="n in names" :key="n" :content="n" overflow-only>
    <span style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;border:1px solid var(--fu-border);border-radius:6px;padding:4px 8px">{{ n }}</span>
  </FuTooltip>
</div>\`
  })
}`,...l.parameters?.docs?.source},description:{story:"6. overflow-only: only the name that's cut off shows a tooltip.",...l.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "Rich content",
  render: () => ({
    components: {
      FuTooltip,
      FuAvatar
    },
    template: \`
<div style="padding:60px">
  <FuTooltip placement="right">
    <FuAvatar name="Amara Okafor" size="md" />
    <template #content><strong>Amara Okafor</strong><br />amara@northwind.example</template>
  </FuTooltip>
</div>\`
  })
}`,...r.parameters?.docs?.source},description:{story:"7. Rich content through the #content slot.",...r.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Long text",
  render: () => ({
    components: {
      FuTooltip,
      FusionBadge
    },
    template: \`
<div style="padding:100px 60px">
  <FuTooltip content="Billable time is charged to the client at the rate on the budget service the time was booked to. Non-billable time still counts towards the budget's hours.">
    <FusionBadge text="Billable" variant="subtle" />
  </FuTooltip>
</div>\`
  })
}`,...p.parameters?.docs?.source},description:{story:"8. Long text wraps at max-width.",...p.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionActionButton,
      FuTooltip,
      Clock
    },
    setup: () => ({
      tools: [{
        icon: Bold,
        label: "Bold"
      }, {
        icon: Italic,
        label: "Italic"
      }, {
        icon: Underline,
        label: "Underline"
      }, {
        icon: Strikethrough,
        label: "Strikethrough"
      }, {
        icon: Link2,
        label: "Link"
      }, {
        icon: List,
        label: "Bullet list"
      }]
    }),
    template: \`
<div style="display:flex;gap:4px;align-items:center;padding:60px">
  <FusionActionButton v-for="t in tools" :key="t.label" :icon="t.icon" :tooltip="t.label" size="sm" variant="ghost" />
  <FuTooltip content="Billable time"><Clock :size="16" aria-label="Billable time" style="margin-left:8px" /></FuTooltip>
</div>\`
  })
}`,...d.parameters?.docs?.source},description:{story:"9. A toolbar: the first tooltip waits, the next ones open at once.",...d.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Dark mode",
  render: () => ({
    components: {
      FuTooltip,
      FusionButton,
      FusionBadge
    },
    setup() {
      const root = document.documentElement;
      const before = root.getAttribute("data-theme");
      const dark = ref(true);
      const apply = () => root.setAttribute("data-theme", dark.value ? "dark" : "light");
      apply();
      const toggle = () => {
        dark.value = !dark.value;
        apply();
      };
      onBeforeUnmount(() => before ? root.setAttribute("data-theme", before) : root.removeAttribute("data-theme"));
      return {
        dark,
        toggle
      };
    },
    template: \`
<div style="padding:60px;display:flex;gap:16px;align-items:center;background:var(--fu-content-body);color:var(--fu-color-text);border-radius:12px">
  <FusionButton :text="dark ? 'Switch to light' : 'Switch to dark'" variant="outline" size="sm" @click="toggle" />
  <FuTooltip content="Uses --fu-tooltip-bg and --fu-tooltip-text"><FusionBadge text="Hover me" variant="subtle" /></FuTooltip>
</div>\`
  })
}`,...c.parameters?.docs?.source},description:{story:"10. Dark mode: the colours follow the theme.",...c.parameters?.docs?.description}}};const G=["Basic","AllPlacements","NearTheEdges","InsideScrollAndModal","DisabledButton","OverflowOnly","RichContent","LongText","Toolbar","DarkMode"];export{n as AllPlacements,o as Basic,c as DarkMode,s as DisabledButton,a as InsideScrollAndModal,p as LongText,i as NearTheEdges,l as OverflowOnly,r as RichContent,d as Toolbar,G as __namedExportsOrder,q as default};
