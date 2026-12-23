import{m as n}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const i={title:"Fusion/Data Display/FuProjectCard",component:n,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:`
The **FuProjectCard** component summarises one project: its name, the current stage, what is needed next, and a small footer line. It is built on \`FuCard\`, so it uses the same theme-aware background and single border.

---

### Key Features
- **Name** in a semibold heading
- **Stage and highlight**: the stage in normal text, followed by an accented phrase such as "we need your feedback"
- **Meta** footer in muted text, for example a step count
- **Clickable**: pass \`href\` to make the whole card a link

---

### Example Usage

\`\`\`vue
<template>
  <FuProjectCard
    name="Website redesign"
    stage="Design stage"
    highlight="we need your feedback"
    meta="Step 2 of 4"
    href="/projects/1"
  />
</template>
\`\`\`
        `}}},argTypes:{name:{control:"text",description:"Project name"},stage:{control:"text",description:"Current stage"},highlight:{control:"text",description:"What is needed next, shown in the accent colour"},meta:{control:"text",description:"Small footer line"},href:{control:"text",description:"Renders the card as a link"},clickable:{control:"boolean",description:"Renders the card as a button and emits click"}},decorators:[()=>({template:'<div style="max-width: 320px;"><story /></div>'})]},e={args:{name:"Website redesign",stage:"Design stage",highlight:"we need your feedback",meta:"Step 2 of 4"}},t={args:{name:"Brand refresh",stage:"Final files",meta:"Step 4 of 4"}},a={args:{name:"Ongoing support",stage:"Retainer",highlight:"contract to sign",meta:"Starts once signed",href:"#"}},r={decorators:[()=>({template:'<div style="max-width: 1000px;"><story /></div>'})],render:()=>({components:{FuProjectCard:n},template:`
      <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px;">
        <FuProjectCard name="Website redesign" stage="Design stage" highlight="we need your feedback" meta="Step 2 of 4" />
        <FuProjectCard name="Brand refresh" stage="Final files" meta="Step 4 of 4" />
        <FuProjectCard name="Ongoing support" stage="Retainer" highlight="contract to sign" meta="Starts once signed" />
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Website redesign",
    stage: "Design stage",
    highlight: "we need your feedback",
    meta: "Step 2 of 4"
  }
}`,...e.parameters?.docs?.source},description:{story:"Default card showing a project that needs the client.",...e.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Brand refresh",
    stage: "Final files",
    meta: "Step 4 of 4"
  }
}`,...t.parameters?.docs?.source},description:{story:"Nothing needed from the client.",...t.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Ongoing support",
    stage: "Retainer",
    highlight: "contract to sign",
    meta: "Starts once signed",
    href: "#"
  }
}`,...a.parameters?.docs?.source},description:{story:"Whole card is a link.",...a.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  decorators: [() => ({
    template: '<div style="max-width: 1000px;"><story /></div>'
  })],
  render: () => ({
    components: {
      FuProjectCard
    },
    template: \`
      <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px;">
        <FuProjectCard name="Website redesign" stage="Design stage" highlight="we need your feedback" meta="Step 2 of 4" />
        <FuProjectCard name="Brand refresh" stage="Final files" meta="Step 4 of 4" />
        <FuProjectCard name="Ongoing support" stage="Retainer" highlight="contract to sign" meta="Starts once signed" />
      </div>
    \`
  })
}`,...r.parameters?.docs?.source},description:{story:"Three cards in a row, as on the portal home page.",...r.parameters?.docs?.description}}};const d=["Default","NothingNeeded","AsLink","Row"];export{a as AsLink,e as Default,t as NothingNeeded,r as Row,d as __namedExportsOrder,i as default};
