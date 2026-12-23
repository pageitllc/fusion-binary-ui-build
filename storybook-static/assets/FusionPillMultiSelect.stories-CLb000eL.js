import{as as o,r as a}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const u={title:"Fusion/Forms/FusionPillMultiSelect",component:o,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"\nPills where **several** can be chosen at once. A tick shows on each chosen pill. Same options as **FusionPillSelect**: `{ value, label, icon?, disabled?, disabledReason? }`.\n\n- `v-model`: an array of the chosen values.\n- `size`: `sm`, `md`, `lg`. `disabled` and `readonly` work on the whole group, and `disabled` on one option turns off that pill.\n- For a single choice use **FusionPillSelect**.\n"}}}},t=[{value:"design",label:"Design"},{value:"build",label:"Build"},{value:"copy",label:"Copywriting"},{value:"seo",label:"SEO"},{value:"hosting",label:"Hosting",disabled:!0,disabledReason:"Already included in the plan"},{value:"photo",label:"Photography"}],e={args:{options:t},render:s=>({components:{FusionPillMultiSelect:o},setup(){const n=a(["design","seo"]);return{args:s,value:n}},template:`<div style="max-width:560px"><FusionPillMultiSelect v-bind="args" v-model="value" /><p style="font-size:13px;margin-top:14px">Chosen: <b>{{ value.join(', ') || 'none' }}</b></p></div>`})},l={args:{options:t,size:"sm"},render:s=>({components:{FusionPillMultiSelect:o},setup(){const n=a([]);return{args:s,value:n}},template:'<div style="max-width:560px"><FusionPillMultiSelect v-bind="args" v-model="value" /></div>'})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    options
  },
  render: args => ({
    components: {
      FusionPillMultiSelect
    },
    setup() {
      const value = ref<(string | number)[]>(["design", "seo"]);
      return {
        args,
        value
      };
    },
    template: \`<div style="max-width:560px"><FusionPillMultiSelect v-bind="args" v-model="value" /><p style="font-size:13px;margin-top:14px">Chosen: <b>{{ value.join(', ') || 'none' }}</b></p></div>\`
  })
}`,...e.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    options,
    size: "sm"
  },
  render: args => ({
    components: {
      FusionPillMultiSelect
    },
    setup() {
      const value = ref<(string | number)[]>([]);
      return {
        args,
        value
      };
    },
    template: \`<div style="max-width:560px"><FusionPillMultiSelect v-bind="args" v-model="value" /></div>\`
  })
}`,...l.parameters?.docs?.source}}};const d=["Default","Small"];export{e as Default,l as Small,d as __namedExportsOrder,u as default};
