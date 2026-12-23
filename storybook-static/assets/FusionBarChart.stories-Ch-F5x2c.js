import{p as a}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const v={title:"Fusion/Data Display/FusionBarChart",component:a,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"\nBars for one or several series. Vertical or horizontal, side by side or stacked.\n\n- `categories`: the labels along the axis. `series`: `{ name, values, color? }`, where `values` lines up with the categories.\n- `orientation`: `vertical` or `horizontal`. `stacked` stacks the series instead of putting them side by side.\n- The scale rounds up to a tidy number by itself. Set `max` to fix it.\n- `showValues` writes the number on each bar. `showGrid` draws the dashed grid. `legend` shows when there is more than one series.\n- `formatValue` formats numbers. Hover a bar to highlight it. Click emits `select`.\n- `loading` and an empty state are built in.\n\n```vue\n<FusionBarChart :categories=\"['Jun','Jul','Aug']\" :series=\"[{ name: 'Logged', values: [32, 41, 38] }]\" />\n```\n"}}},argTypes:{orientation:{control:"radio",options:["vertical","horizontal"]},stacked:{control:"boolean"},showValues:{control:"boolean"},showGrid:{control:"boolean"},height:{control:{type:"range",min:120,max:400,step:10}},loading:{control:"boolean"}}},r=["Jun","Jul","Aug","Sep","Oct","Nov"],n=e=>`<div style="max-width:640px">${e}</div>`,s=e=>`${e} h`,o={name:"Hours logged per month",args:{categories:r,series:[{name:"Logged",values:[32,41,38,52,47,29]}],formatValue:s},render:e=>({components:{FusionBarChart:a},setup:()=>({args:e}),template:n('<FusionBarChart v-bind="args" />')})},t={name:"Estimate against logged",args:{categories:["Brand","Website","Admin","Launch"],series:[{name:"Estimated",values:[30,96,12,6],color:"#c9c9c9"},{name:"Logged",values:[18.5,58,7.5,0]}],showValues:!0,formatValue:s},render:e=>({components:{FusionBarChart:a},setup:()=>({args:e}),template:n('<FusionBarChart v-bind="args" />')})},i={name:"Stacked: billable and not",args:{categories:r,series:[{name:"Billable",values:[24,33,30,40,38,22],color:"var(--fu-color-success, #6c9a2e)"},{name:"Not billable",values:[8,8,8,12,9,7],color:"#c9c9c9"}],stacked:!0,formatValue:s},render:e=>({components:{FusionBarChart:a},setup:()=>({args:e}),template:n('<FusionBarChart v-bind="args" />')})},l={name:"Workload by person (horizontal)",args:{orientation:"horizontal",categories:["Amara Okafor","Jonas Lind","Lee Park","Priya Nair"],series:[{name:"Hours this week",values:[34,29,38,21]}],showValues:!0,formatValue:s},render:e=>({components:{FusionBarChart:a},setup:()=>({args:e}),template:n('<FusionBarChart v-bind="args" />')})},u={name:"Horizontal and stacked",args:{orientation:"horizontal",stacked:!0,categories:["Amara Okafor","Jonas Lind","Lee Park","Priya Nair"],series:[{name:"Design",values:[20,12,30,5]},{name:"Build",values:[8,14,4,12]},{name:"Admin",values:[6,3,4,4],color:"var(--fu-color-warning, #f0a135)"}],showValues:!0,formatValue:s},render:e=>({components:{FusionBarChart:a},setup:()=>({args:e}),template:n('<FusionBarChart v-bind="args" />')})},c={name:"Money, with values",args:{categories:r,series:[{name:"Invoiced",values:[4200,5100,3800,6400,5900,2700],color:"#3a8be0"}],showValues:!0,formatValue:e=>`£${(e/1e3).toFixed(1)}k`},render:e=>({components:{FusionBarChart:a},setup:()=>({args:e}),template:n('<FusionBarChart v-bind="args" />')})},m={name:"Taller, no grid",args:{categories:r,series:[{name:"Logged",values:[32,41,38,52,47,29]}],height:340,showGrid:!1},render:e=>({components:{FusionBarChart:a},setup:()=>({args:e}),template:n('<FusionBarChart v-bind="args" />')})},d={args:{categories:r,series:[{name:"Logged",values:[]}],loading:!0},render:e=>({components:{FusionBarChart:a},setup:()=>({args:e}),template:n('<FusionBarChart v-bind="args" />')})},g={args:{categories:r,series:[{name:"Logged",values:[0,0,0,0,0,0]}],emptyText:"No time logged yet"},render:e=>({components:{FusionBarChart:a},setup:()=>({args:e}),template:n('<FusionBarChart v-bind="args" />')})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Hours logged per month",
  args: {
    categories: months,
    series: [{
      name: "Logged",
      values: [32, 41, 38, 52, 47, 29]
    }],
    formatValue: hours
  },
  render: args => ({
    components: {
      FusionBarChart
    },
    setup: () => ({
      args
    }),
    template: wrap(\`<FusionBarChart v-bind="args" />\`)
  })
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "Estimate against logged",
  args: {
    categories: ["Brand", "Website", "Admin", "Launch"],
    series: [{
      name: "Estimated",
      values: [30, 96, 12, 6],
      color: "#c9c9c9"
    }, {
      name: "Logged",
      values: [18.5, 58, 7.5, 0]
    }],
    showValues: true,
    formatValue: hours
  },
  render: args => ({
    components: {
      FusionBarChart
    },
    setup: () => ({
      args
    }),
    template: wrap(\`<FusionBarChart v-bind="args" />\`)
  })
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Stacked: billable and not",
  args: {
    categories: months,
    series: [{
      name: "Billable",
      values: [24, 33, 30, 40, 38, 22],
      color: "var(--fu-color-success, #6c9a2e)"
    }, {
      name: "Not billable",
      values: [8, 8, 8, 12, 9, 7],
      color: "#c9c9c9"
    }],
    stacked: true,
    formatValue: hours
  },
  render: args => ({
    components: {
      FusionBarChart
    },
    setup: () => ({
      args
    }),
    template: wrap(\`<FusionBarChart v-bind="args" />\`)
  })
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Workload by person (horizontal)",
  args: {
    orientation: "horizontal",
    categories: ["Amara Okafor", "Jonas Lind", "Lee Park", "Priya Nair"],
    series: [{
      name: "Hours this week",
      values: [34, 29, 38, 21]
    }],
    showValues: true,
    formatValue: hours
  },
  render: args => ({
    components: {
      FusionBarChart
    },
    setup: () => ({
      args
    }),
    template: wrap(\`<FusionBarChart v-bind="args" />\`)
  })
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Horizontal and stacked",
  args: {
    orientation: "horizontal",
    stacked: true,
    categories: ["Amara Okafor", "Jonas Lind", "Lee Park", "Priya Nair"],
    series: [{
      name: "Design",
      values: [20, 12, 30, 5]
    }, {
      name: "Build",
      values: [8, 14, 4, 12]
    }, {
      name: "Admin",
      values: [6, 3, 4, 4],
      color: "var(--fu-color-warning, #f0a135)"
    }],
    showValues: true,
    formatValue: hours
  },
  render: args => ({
    components: {
      FusionBarChart
    },
    setup: () => ({
      args
    }),
    template: wrap(\`<FusionBarChart v-bind="args" />\`)
  })
}`,...u.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Money, with values",
  args: {
    categories: months,
    series: [{
      name: "Invoiced",
      values: [4200, 5100, 3800, 6400, 5900, 2700],
      color: "#3a8be0"
    }],
    showValues: true,
    formatValue: (n: number) => \`£\${(n / 1000).toFixed(1)}k\`
  },
  render: args => ({
    components: {
      FusionBarChart
    },
    setup: () => ({
      args
    }),
    template: wrap(\`<FusionBarChart v-bind="args" />\`)
  })
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Taller, no grid",
  args: {
    categories: months,
    series: [{
      name: "Logged",
      values: [32, 41, 38, 52, 47, 29]
    }],
    height: 340,
    showGrid: false
  },
  render: args => ({
    components: {
      FusionBarChart
    },
    setup: () => ({
      args
    }),
    template: wrap(\`<FusionBarChart v-bind="args" />\`)
  })
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    categories: months,
    series: [{
      name: "Logged",
      values: []
    }],
    loading: true
  },
  render: args => ({
    components: {
      FusionBarChart
    },
    setup: () => ({
      args
    }),
    template: wrap(\`<FusionBarChart v-bind="args" />\`)
  })
}`,...d.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    categories: months,
    series: [{
      name: "Logged",
      values: [0, 0, 0, 0, 0, 0]
    }],
    emptyText: "No time logged yet"
  },
  render: args => ({
    components: {
      FusionBarChart
    },
    setup: () => ({
      args
    }),
    template: wrap(\`<FusionBarChart v-bind="args" />\`)
  })
}`,...g.parameters?.docs?.source}}};const b=["Default","Grouped","Stacked","Horizontal","HorizontalStacked","Money","Tall","Loading","Empty"];export{o as Default,g as Empty,t as Grouped,l as Horizontal,u as HorizontalStacked,d as Loading,c as Money,i as Stacked,m as Tall,b as __namedExportsOrder,v as default};
