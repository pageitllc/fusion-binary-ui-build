import{aA as s}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const o={title:"Fusion/Feedback/FusionSpinner",component:s,tags:["autodocs"],parameters:{docs:{description:{component:'\n### **FusionSpinner**\n\nA small spinning ring that shows something is loading. It takes the colour of the text around it.\n\n```vue\n<FusionSpinner v-if="loading" size="sm" />\n```\n\n| Prop | Type | Default | What it does |\n|---|---|---|---|\n| `size` | `"xs" \\| "sm" \\| "md" \\| "lg"` | `"md"` | 12, 16, 20 or 28 pixels. |\n| `label` | `string` | `"Loading"` | Read out by screen readers. |\n'}}},argTypes:{size:{control:"inline-radio",options:["xs","sm","md","lg"]}}},e={args:{size:"md"}},n={render:()=>({components:{FusionSpinner:s},template:`
      <div style="display: flex; align-items: center; gap: 1rem">
        <FusionSpinner size="xs" />
        <FusionSpinner size="sm" />
        <FusionSpinner size="md" />
        <FusionSpinner size="lg" />
      </div>`})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionSpinner
    },
    template: \`
      <div style="display: flex; align-items: center; gap: 1rem">
        <FusionSpinner size="xs" />
        <FusionSpinner size="sm" />
        <FusionSpinner size="md" />
        <FusionSpinner size="lg" />
      </div>\`
  })
}`,...n.parameters?.docs?.source}}};const t=["Default","Sizes"];export{e as Default,n as Sizes,t as __namedExportsOrder,o as default};
