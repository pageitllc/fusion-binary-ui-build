import{f as r,l,ad as a,h as u}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const c={title:"Fusion/Data Display/FuListRow",component:a,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:`
The **FuListRow** component is a single row in a list: an optional leading element, a title with a supporting line, and an optional trailing action. One component covers task lists, activity feeds and people lists.

---

### Key Features
- **Leading slot**: a dot, an avatar or an icon
- **Title and subtitle**: pass plain text with \`title\` and \`subtitle\`, or use the default and \`subtitle\` slots for rich text such as a bold name
- **Actions slot**: trailing buttons, which do not trigger the row's own click
- **Dividers**: a line is drawn only between rows, never above the first or below the last. Set \`divided="false"\` for no lines
- **Clickable**: pass \`href\` or \`clickable\` for an interactive row

---

### Example Usage

\`\`\`vue
<template>
  <FuCard flush>
    <FuListRow title="Approve the homepage design" subtitle="Website redesign">
      <template #actions>
        <FusionButton text="Review" />
      </template>
    </FuListRow>
    <FuListRow title="Sign the retainer contract" subtitle="Ongoing support" />
  </FuCard>
</template>
\`\`\`
        `}}},argTypes:{title:{control:"text",description:"Main line"},subtitle:{control:"text",description:"Supporting line under the title"},divided:{control:"boolean",description:"Draws a divider between rows"},href:{control:"text",description:"Renders the row as a link"},clickable:{control:"boolean",description:"Renders the row as a button and emits click"}},decorators:[()=>({template:'<div style="max-width: 520px;"><story /></div>'})]},t={args:{title:"Approve the homepage design",subtitle:"Website redesign, shared by Mustafa yesterday"}},e={render:()=>({components:{FuListRow:a,FusionButton:r},template:`
      <FuListRow title="Sign the retainer contract" subtitle="Ongoing support, sent 28 Oct">
        <template #actions>
          <FusionButton text="Sign" />
        </template>
      </FuListRow>
    `})},s={render:()=>({components:{FuListRow:a,FuAvatar:u},template:`
      <FuListRow subtitle="Yesterday, Website redesign">
        <template #leading>
          <FuAvatar name="Mustafa Omar" size="md" />
        </template>
        <strong>Mustafa</strong> shared the homepage design for your review.
      </FuListRow>
    `})},i={render:()=>({components:{FuListRow:a,FuCard:l,FusionButton:r},template:`
      <FuCard title="Waiting on you">
        <FuListRow title="Approve the homepage design" subtitle="Website redesign">
          <template #actions><FusionButton text="Review" /></template>
        </FuListRow>
        <FuListRow title="Sign the retainer contract" subtitle="Ongoing support">
          <template #actions><FusionButton text="Sign" /></template>
        </FuListRow>
        <FuListRow title="Answer three questions about your brand" subtitle="Brand brief form">
          <template #actions><FusionButton text="Open form" variant="outline" /></template>
        </FuListRow>
      </FuCard>
    `})},n={render:()=>({components:{FuListRow:a},template:`
      <div>
        <FuListRow :divided="false" title="First row" subtitle="No line below" />
        <FuListRow :divided="false" title="Second row" subtitle="No line above" />
      </div>
    `})},o={args:{title:"Brand assets",subtitle:"12 files",href:"#"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Approve the homepage design",
    subtitle: "Website redesign, shared by Mustafa yesterday"
  }
}`,...t.parameters?.docs?.source},description:{story:"Default row with a title and subtitle.",...t.parameters?.docs?.description}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FuListRow,
      FusionButton
    },
    template: \`
      <FuListRow title="Sign the retainer contract" subtitle="Ongoing support, sent 28 Oct">
        <template #actions>
          <FusionButton text="Sign" />
        </template>
      </FuListRow>
    \`
  })
}`,...e.parameters?.docs?.source},description:{story:"Row with a trailing action button.",...e.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FuListRow,
      FuAvatar
    },
    template: \`
      <FuListRow subtitle="Yesterday, Website redesign">
        <template #leading>
          <FuAvatar name="Mustafa Omar" size="md" />
        </template>
        <strong>Mustafa</strong> shared the homepage design for your review.
      </FuListRow>
    \`
  })
}`,...s.parameters?.docs?.source},description:{story:"Avatar in the leading slot with rich text in the title.",...s.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FuListRow,
      FuCard,
      FusionButton
    },
    template: \`
      <FuCard title="Waiting on you">
        <FuListRow title="Approve the homepage design" subtitle="Website redesign">
          <template #actions><FusionButton text="Review" /></template>
        </FuListRow>
        <FuListRow title="Sign the retainer contract" subtitle="Ongoing support">
          <template #actions><FusionButton text="Sign" /></template>
        </FuListRow>
        <FuListRow title="Answer three questions about your brand" subtitle="Brand brief form">
          <template #actions><FusionButton text="Open form" variant="outline" /></template>
        </FuListRow>
      </FuCard>
    \`
  })
}`,...i.parameters?.docs?.source},description:{story:"Several rows in a flush card. Dividers appear only between rows.",...i.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FuListRow
    },
    template: \`
      <div>
        <FuListRow :divided="false" title="First row" subtitle="No line below" />
        <FuListRow :divided="false" title="Second row" subtitle="No line above" />
      </div>
    \`
  })
}`,...n.parameters?.docs?.source},description:{story:"Dividers turned off.",...n.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Brand assets",
    subtitle: "12 files",
    href: "#"
  }
}`,...o.parameters?.docs?.source},description:{story:"Whole row as a link.",...o.parameters?.docs?.description}}};const m=["Default","WithAction","WithAvatar","InACard","WithoutDividers","AsLink"];export{o as AsLink,t as Default,i as InACard,e as WithAction,s as WithAvatar,n as WithoutDividers,m as __namedExportsOrder,c as default};
