import{aw as n,r as d}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const v={title:"Fusion/Data Display/FusionProgressBar",component:n,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:'\nA plain bar for progress, budget and retainer use.\n\n- `value` and `max`: a single bar.\n- `tone="auto"`: the bar turns amber at `warnAt` (default 80%) and red at `dangerAt` (default 100%). This is what the retainer uses ("Alerts at 80% and 100%").\n- `segments`: several parts of one whole (Done, In progress, To do) with a legend.\n- `valueText`: the text on the right, for example "14.5 of 20 h". By default it shows the percentage.\n- `size`: `sm`, `md`, `lg`. `indeterminate` for unknown progress.\n\n```vue\n<FusionProgressBar label="Retainer: November" :value="14.5" :max="20" tone="auto" valueText="14.5 of 20 h" />\n<FusionProgressBar :segments="[{ value: 12, label: \'Done\', tone: \'success\' }, { value: 8, label: \'In progress\', tone: \'info\' }, { value: 5, label: \'To do\', tone: \'muted\' }]" />\n```\n'}}},argTypes:{value:{control:{type:"range",min:0,max:120}},max:{control:"number"},size:{control:"radio",options:["sm","md","lg"]},tone:{control:"select",options:["default","success","warning","danger","auto"]},showValue:{control:"boolean"},indeterminate:{control:"boolean"}}},r=e=>`<div style="max-width:460px">${e}</div>`,a={args:{label:"Project progress",value:52,max:100},render:e=>({components:{FusionProgressBar:n},setup:()=>({args:e}),template:r('<FusionProgressBar v-bind="args" />')})},s={name:"Retainer with alerts at 80% and 100%",render:()=>({components:{FusionProgressBar:n},setup:()=>({}),template:r(`
<div style="display:flex;flex-direction:column;gap:20px">
  <FusionProgressBar label="Retainer: November" :value="14.5" :max="20" tone="auto" valueText="14.5 of 20 h" />
  <FusionProgressBar label="Support hours" :value="17" :max="20" tone="auto" valueText="17 of 20 h" />
  <FusionProgressBar label="Website rebuild" :value="38" :max="36" tone="auto" valueText="38 of 36 h, over" />
</div>`)})},o={name:"Segments: tasks by status",render:()=>({components:{FusionProgressBar:n},setup:()=>({segments:[{value:12,label:"Done",tone:"success"},{value:8,label:"Working on it",tone:"info"},{value:3,label:"Client feedback",tone:"danger"},{value:9,label:"Backlog",tone:"muted"}]}),template:r('<FusionProgressBar label="32 tasks" :segments="segments" :max="32" size="lg" />')})},t={render:()=>({components:{FusionProgressBar:n},template:r(`
<div style="display:flex;flex-direction:column;gap:16px">
  <FusionProgressBar size="sm" label="Small" :value="30" />
  <FusionProgressBar size="md" label="Medium" :value="55" />
  <FusionProgressBar size="lg" label="Large" :value="80" />
</div>`)})},l={render:()=>({components:{FusionProgressBar:n},template:r(`
<div style="display:flex;flex-direction:column;gap:16px">
  <FusionProgressBar label="Default" :value="60" />
  <FusionProgressBar label="Success" :value="100" tone="success" />
  <FusionProgressBar label="Warning" :value="85" tone="warning" />
  <FusionProgressBar label="Danger" :value="95" tone="danger" />
</div>`)})},i={args:{label:"Pulling frames from Figma",indeterminate:!0},render:e=>({components:{FusionProgressBar:n},setup:()=>({args:e}),template:r('<FusionProgressBar v-bind="args" />')})},u={name:"Bar only, no label or number",args:{value:40,showValue:!1},render:e=>({components:{FusionProgressBar:n},setup:()=>({args:e}),template:r('<FusionProgressBar v-bind="args" />')})},m={name:"Moving (try the slider)",render:()=>({components:{FusionProgressBar:n},setup(){return{logged:d(14.5)}},template:r(`
<div>
  <input type="range" min="0" max="26" step="0.5" v-model.number="logged" style="width:100%;margin-bottom:12px" />
  <FusionProgressBar label="Retainer: November" :value="logged" :max="20" tone="auto" :valueText="logged + ' of 20 h'" />
</div>`)})},g={name:"Inline (for table cells)",args:{value:100,max:100,size:"md",tone:"success",inline:!0},render:e=>({components:{FusionProgressBar:n},setup:()=>({args:e}),template:`<div style="display:flex; flex-direction:column; gap:16px; max-width:280px">
            <FusionProgressBar v-bind="args" />
            <FusionProgressBar :value="30" :max="38" size="md" tone="success" inline valueText="30 of 38 h" />
            <FusionProgressBar :value="46" :max="40" size="md" tone="danger" inline valueText="46 of 40 h" />
        </div>`})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Project progress",
    value: 52,
    max: 100
  },
  render: args => ({
    components: {
      FusionProgressBar
    },
    setup: () => ({
      args
    }),
    template: narrow(\`<FusionProgressBar v-bind="args" />\`)
  })
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Retainer with alerts at 80% and 100%",
  render: () => ({
    components: {
      FusionProgressBar
    },
    setup: () => ({}),
    template: narrow(\`
<div style="display:flex;flex-direction:column;gap:20px">
  <FusionProgressBar label="Retainer: November" :value="14.5" :max="20" tone="auto" valueText="14.5 of 20 h" />
  <FusionProgressBar label="Support hours" :value="17" :max="20" tone="auto" valueText="17 of 20 h" />
  <FusionProgressBar label="Website rebuild" :value="38" :max="36" tone="auto" valueText="38 of 36 h, over" />
</div>\`)
  })
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Segments: tasks by status",
  render: () => ({
    components: {
      FusionProgressBar
    },
    setup: () => ({
      segments: [{
        value: 12,
        label: "Done",
        tone: "success"
      }, {
        value: 8,
        label: "Working on it",
        tone: "info"
      }, {
        value: 3,
        label: "Client feedback",
        tone: "danger"
      }, {
        value: 9,
        label: "Backlog",
        tone: "muted"
      }]
    }),
    template: narrow(\`<FusionProgressBar label="32 tasks" :segments="segments" :max="32" size="lg" />\`)
  })
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionProgressBar
    },
    template: narrow(\`
<div style="display:flex;flex-direction:column;gap:16px">
  <FusionProgressBar size="sm" label="Small" :value="30" />
  <FusionProgressBar size="md" label="Medium" :value="55" />
  <FusionProgressBar size="lg" label="Large" :value="80" />
</div>\`)
  })
}`,...t.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionProgressBar
    },
    template: narrow(\`
<div style="display:flex;flex-direction:column;gap:16px">
  <FusionProgressBar label="Default" :value="60" />
  <FusionProgressBar label="Success" :value="100" tone="success" />
  <FusionProgressBar label="Warning" :value="85" tone="warning" />
  <FusionProgressBar label="Danger" :value="95" tone="danger" />
</div>\`)
  })
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Pulling frames from Figma",
    indeterminate: true
  },
  render: args => ({
    components: {
      FusionProgressBar
    },
    setup: () => ({
      args
    }),
    template: narrow(\`<FusionProgressBar v-bind="args" />\`)
  })
}`,...i.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Bar only, no label or number",
  args: {
    value: 40,
    showValue: false
  },
  render: args => ({
    components: {
      FusionProgressBar
    },
    setup: () => ({
      args
    }),
    template: narrow(\`<FusionProgressBar v-bind="args" />\`)
  })
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Moving (try the slider)",
  render: () => ({
    components: {
      FusionProgressBar
    },
    setup() {
      const logged = ref(14.5);
      return {
        logged
      };
    },
    template: narrow(\`
<div>
  <input type="range" min="0" max="26" step="0.5" v-model.number="logged" style="width:100%;margin-bottom:12px" />
  <FusionProgressBar label="Retainer: November" :value="logged" :max="20" tone="auto" :valueText="logged + ' of 20 h'" />
</div>\`)
  })
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Inline (for table cells)",
  args: {
    value: 100,
    max: 100,
    size: "md",
    tone: "success",
    inline: true
  },
  render: args => ({
    components: {
      FusionProgressBar
    },
    setup: () => ({
      args
    }),
    template: \`<div style="display:flex; flex-direction:column; gap:16px; max-width:280px">
            <FusionProgressBar v-bind="args" />
            <FusionProgressBar :value="30" :max="38" size="md" tone="success" inline valueText="30 of 38 h" />
            <FusionProgressBar :value="46" :max="40" size="md" tone="danger" inline valueText="46 of 40 h" />
        </div>\`
  })
}`,...g.parameters?.docs?.source}}};const b=["Default","Retainer","SegmentedTasks","Sizes","Tones","Indeterminate","NoText","LiveTimer","Inline"];export{a as Default,i as Indeterminate,g as Inline,m as LiveTimer,u as NoText,s as Retainer,o as SegmentedTasks,t as Sizes,l as Tones,b as __namedExportsOrder,v as default};
