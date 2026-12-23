import{q as i}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const g={title:"Fusion/Data Display/FusionDonut",component:i,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"\nParts of a whole as a ring, with a number in the middle and a legend. Hover a slice or a legend row to highlight it.\n\n- `segments`: `{ label, value, color? }`. Colours default to the library palette.\n- `centerValue` / `centerLabel`: what shows in the middle. Defaults to the total. The `center` slot replaces it.\n- `legend`: `right`, `bottom` or `none`. `showPercent` shows percentages instead of values.\n- `size` and `thickness` are in px. `formatValue` formats numbers (money, hours).\n- Emits `hover` with the segment, or null.\n\n```vue\n<FusionDonut :segments=\"[{ label: 'Done', value: 12 }, { label: 'In progress', value: 8 }]\" centerLabel=\"tasks\" />\n```\n"}}},argTypes:{size:{control:{type:"range",min:100,max:280,step:10}},thickness:{control:{type:"range",min:6,max:40}},legend:{control:"radio",options:["right","bottom","none"]},showPercent:{control:"boolean"}}},n=[{label:"Done",value:12,color:"var(--fu-color-success, #6c9a2e)"},{label:"Working on it",value:8,color:"#3a8be0"},{label:"Internal QC",value:4,color:"#a975d8"},{label:"Client feedback",value:3,color:"var(--fu-color-danger, #c2417a)"},{label:"Backlog",value:9,color:"#c9c9c9"}],a={name:"Tasks by status",args:{segments:n,centerLabel:"tasks"}},s={name:"Money, formatted",args:{segments:[{label:"Paid",value:7600},{label:"Invoiced",value:3400},{label:"Not yet invoiced",value:2200}],centerLabel:"total value",formatValue:e=>`£${e.toLocaleString("en-GB")}`}},t={name:"Legend below, percentages",args:{segments:n,legend:"bottom",showPercent:!0,centerLabel:"tasks"},render:e=>({components:{FusionDonut:i},setup:()=>({args:e}),template:'<div style="max-width:320px"><FusionDonut v-bind="args" /></div>'})},r={args:{segments:n,legend:"none",size:120,thickness:14,centerLabel:"tasks"}},o={args:{segments:n.slice(0,3),size:200,thickness:40,centerLabel:"tasks"}},l={name:"A budget: used and left",args:{segments:[{label:"Used",value:62,color:"var(--fu-brand-primary-base, #2a0808)"},{label:"Left",value:28,color:"#e4e4e6"}],centerValue:"69%",centerLabel:"of 90 h",formatValue:e=>`${e} h`}},c={name:"Your own centre",args:{segments:n},render:e=>({components:{FusionDonut:i},setup:()=>({args:e}),template:`
<FusionDonut v-bind="args">
  <template #center="{ total }">
    <b style="font-size:30px">{{ Math.round((12 / total) * 100) }}%</b>
    <span style="font-size:12px;opacity:.7">complete</span>
  </template>
</FusionDonut>`})},m={args:{segments:[],emptyText:"No tasks yet"}},u={args:{segments:[{label:"Done",value:5}],centerLabel:"tasks"}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "Tasks by status",
  args: {
    segments: tasks,
    centerLabel: "tasks"
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Money, formatted",
  args: {
    segments: [{
      label: "Paid",
      value: 7600
    }, {
      label: "Invoiced",
      value: 3400
    }, {
      label: "Not yet invoiced",
      value: 2200
    }],
    centerLabel: "total value",
    formatValue: (n: number) => \`£\${n.toLocaleString("en-GB")}\`
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "Legend below, percentages",
  args: {
    segments: tasks,
    legend: "bottom",
    showPercent: true,
    centerLabel: "tasks"
  },
  render: args => ({
    components: {
      FusionDonut
    },
    setup: () => ({
      args
    }),
    template: \`<div style="max-width:320px"><FusionDonut v-bind="args" /></div>\`
  })
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    segments: tasks,
    legend: "none",
    size: 120,
    thickness: 14,
    centerLabel: "tasks"
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    segments: tasks.slice(0, 3),
    size: 200,
    thickness: 40,
    centerLabel: "tasks"
  }
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "A budget: used and left",
  args: {
    segments: [{
      label: "Used",
      value: 62,
      color: "var(--fu-brand-primary-base, #2a0808)"
    }, {
      label: "Left",
      value: 28,
      color: "#e4e4e6"
    }],
    centerValue: "69%",
    centerLabel: "of 90 h",
    formatValue: (n: number) => \`\${n} h\`
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Your own centre",
  args: {
    segments: tasks
  },
  render: args => ({
    components: {
      FusionDonut
    },
    setup: () => ({
      args
    }),
    template: \`
<FusionDonut v-bind="args">
  <template #center="{ total }">
    <b style="font-size:30px">{{ Math.round((12 / total) * 100) }}%</b>
    <span style="font-size:12px;opacity:.7">complete</span>
  </template>
</FusionDonut>\`
  })
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    segments: [],
    emptyText: "No tasks yet"
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    segments: [{
      label: "Done",
      value: 5
    }],
    centerLabel: "tasks"
  }
}`,...u.parameters?.docs?.source}}};const b=["Default","Money","LegendBelow","NoLegend","Thick","Budget","CustomCenter","Empty","OneSlice"];export{l as Budget,c as CustomCenter,a as Default,m as Empty,t as LegendBelow,s as Money,r as NoLegend,u as OneSlice,o as Thick,b as __namedExportsOrder,g as default};
