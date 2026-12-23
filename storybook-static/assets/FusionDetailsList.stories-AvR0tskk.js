import{h as c,i as g,A as t,r as v}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const F={title:"Fusion/Data Display/FusionDetailsList",component:t,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:'\nLabel and value pairs, like the **Details** panel next to a task.\n\n- `items`: `{ key, label, value, icon, href, hidden, emptyText }`. A row with `hidden: true` is left out (use it for money that team members should not see).\n- Show any value your own way with the slot `value-<key>` (a badge, an avatar, an editable field).\n- `layout`: `inline` (label left, value right) or `stacked` (label above value).\n- `divided` draws lines between rows. `card` (default) draws the white bordered card. `title` adds a heading; the `actions` slot sits at its right.\n- `loading` shows a skeleton.\n\n```vue\n<FusionDetailsList title="Details" :items="items">\n  <template #value-status="{ item }"><FusionBadge :text="item.value" /></template>\n</FusionDetailsList>\n```\n'}}},argTypes:{layout:{control:"radio",options:["inline","stacked"]},divided:{control:"boolean"},card:{control:"boolean"},loading:{control:"boolean"}}},s=[{key:"priority",label:"Priority",value:"Urgent"},{key:"assignee",label:"Assignee",value:"Faris Ansari"},{key:"reviewer",label:"Reviewer",value:"Priya Nair"},{key:"deliverable",label:"Deliverable",value:"UI/UX Design Pages"},{key:"wp",label:"Work package",value:"Requirement gathering"},{key:"start",label:"Start date",value:"10 Nov"},{key:"due",label:"Due date",value:"12 Nov"},{key:"estimate",label:"Estimate",value:"6 h"},{key:"labels",label:"Labels",value:"Design, Website"},{key:"amount",label:"Amount",value:"£650"},{key:"billable",label:"Billable",value:"Yes"}],a=e=>`<div style="max-width:340px">${e}</div>`,n={args:{title:"Details",items:s},render:e=>({components:{FusionDetailsList:t},setup:()=>({args:e}),template:a('<FusionDetailsList v-bind="args" />')})},i={name:"Money hidden for team members (toggle)",render:()=>({components:{FusionDetailsList:t},setup(){const e=v(!0);return{manager:e,list:()=>s.map(p=>["amount","billable"].includes(p.key)?{...p,hidden:!e.value}:p)}},template:a(`
<div>
  <label style="display:flex;gap:8px;align-items:center;font-size:13px;margin-bottom:12px"><input type="checkbox" v-model="manager" /> Viewing as a manager</label>
  <FusionDetailsList title="Details" :items="list()" />
</div>`)})},l={args:{title:"Details",items:s.slice(0,7),divided:!0},render:e=>({components:{FusionDetailsList:t},setup:()=>({args:e}),template:a('<FusionDetailsList v-bind="args" />')})},r={args:{items:s.slice(0,6),layout:"stacked",divided:!0},render:e=>({components:{FusionDetailsList:t},setup:()=>({args:e}),template:a('<FusionDetailsList v-bind="args" />')})},o={name:"Badges, avatars and links in the values",render:()=>({components:{FusionDetailsList:t,FusionBadge:g,FuAvatar:c},setup(){return{rows:[{key:"status",label:"Status",value:"Internal QC"},{key:"assignee",label:"Assignee",value:"Faris Ansari"},{key:"client",label:"Client",value:"Northwind Coffee",href:"#client"},{key:"due",label:"Due date",value:"12 Nov"},{key:"reminder",label:"Reminder",value:"",emptyText:"Not set"}]}},template:a(`
<FusionDetailsList title="Details" :items="rows" divided>
  <template #value-status="{ item }"><FusionBadge :text="item.value" size="sm" variant="subtle" /></template>
  <template #value-assignee="{ item }"><span style="display:inline-flex;align-items:center;gap:8px"><FuAvatar :name="item.value" size="xs" />{{ item.value }}</span></template>
</FusionDetailsList>`)})},d={name:"A heading with actions",args:{title:"Details",items:s.slice(0,4)},render:e=>({components:{FusionDetailsList:t},setup:()=>({args:e}),template:a('<FusionDetailsList v-bind="args"><template #actions><button style="font-size:12px;border:0;background:none;cursor:pointer;text-decoration:underline">Edit</button></template></FusionDetailsList>')})},u={args:{title:"Details",items:[],loading:!0},render:e=>({components:{FusionDetailsList:t},setup:()=>({args:e}),template:a('<FusionDetailsList v-bind="args" />')})},m={name:"Plain, no card",args:{items:s.slice(0,5),card:!1,divided:!0},render:e=>({components:{FusionDetailsList:t},setup:()=>({args:e}),template:a('<FusionDetailsList v-bind="args" />')})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Details",
    items
  },
  render: args => ({
    components: {
      FusionDetailsList
    },
    setup: () => ({
      args
    }),
    template: box(\`<FusionDetailsList v-bind="args" />\`)
  })
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Money hidden for team members (toggle)",
  render: () => ({
    components: {
      FusionDetailsList
    },
    setup() {
      const manager = ref(true);
      const list = () => items.map(i => ["amount", "billable"].includes(i.key) ? {
        ...i,
        hidden: !manager.value
      } : i);
      return {
        manager,
        list
      };
    },
    template: box(\`
<div>
  <label style="display:flex;gap:8px;align-items:center;font-size:13px;margin-bottom:12px"><input type="checkbox" v-model="manager" /> Viewing as a manager</label>
  <FusionDetailsList title="Details" :items="list()" />
</div>\`)
  })
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Details",
    items: items.slice(0, 7),
    divided: true
  },
  render: args => ({
    components: {
      FusionDetailsList
    },
    setup: () => ({
      args
    }),
    template: box(\`<FusionDetailsList v-bind="args" />\`)
  })
}`,...l.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    items: items.slice(0, 6),
    layout: "stacked",
    divided: true
  },
  render: args => ({
    components: {
      FusionDetailsList
    },
    setup: () => ({
      args
    }),
    template: box(\`<FusionDetailsList v-bind="args" />\`)
  })
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Badges, avatars and links in the values",
  render: () => ({
    components: {
      FusionDetailsList,
      FusionBadge,
      FuAvatar
    },
    setup() {
      const rows: DetailItem[] = [{
        key: "status",
        label: "Status",
        value: "Internal QC"
      }, {
        key: "assignee",
        label: "Assignee",
        value: "Faris Ansari"
      }, {
        key: "client",
        label: "Client",
        value: "Northwind Coffee",
        href: "#client"
      }, {
        key: "due",
        label: "Due date",
        value: "12 Nov"
      }, {
        key: "reminder",
        label: "Reminder",
        value: "",
        emptyText: "Not set"
      }];
      return {
        rows
      };
    },
    template: box(\`
<FusionDetailsList title="Details" :items="rows" divided>
  <template #value-status="{ item }"><FusionBadge :text="item.value" size="sm" variant="subtle" /></template>
  <template #value-assignee="{ item }"><span style="display:inline-flex;align-items:center;gap:8px"><FuAvatar :name="item.value" size="xs" />{{ item.value }}</span></template>
</FusionDetailsList>\`)
  })
}`,...o.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "A heading with actions",
  args: {
    title: "Details",
    items: items.slice(0, 4)
  },
  render: args => ({
    components: {
      FusionDetailsList
    },
    setup: () => ({
      args
    }),
    template: box(\`<FusionDetailsList v-bind="args"><template #actions><button style="font-size:12px;border:0;background:none;cursor:pointer;text-decoration:underline">Edit</button></template></FusionDetailsList>\`)
  })
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Details",
    items: [],
    loading: true
  },
  render: args => ({
    components: {
      FusionDetailsList
    },
    setup: () => ({
      args
    }),
    template: box(\`<FusionDetailsList v-bind="args" />\`)
  })
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Plain, no card",
  args: {
    items: items.slice(0, 5),
    card: false,
    divided: true
  },
  render: args => ({
    components: {
      FusionDetailsList
    },
    setup: () => ({
      args
    }),
    template: box(\`<FusionDetailsList v-bind="args" />\`)
  })
}`,...m.parameters?.docs?.source}}};const k=["Default","HiddenForTeamMembers","Divided","Stacked","CustomValues","WithActions","Loading","WithoutCard"];export{o as CustomValues,n as Default,l as Divided,i as HiddenForTeamMembers,u as Loading,r as Stacked,d as WithActions,m as WithoutCard,k as __namedExportsOrder,F as default};
