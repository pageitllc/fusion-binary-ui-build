import{c as h,b3 as n,ac as d,i as b,b4 as k,r}from"./iframe-CyvmX4AN.js";import{S as p}from"./send-DYoJxBm6.js";import{C as y}from"./copy-BwBHRQjK.js";import{A as v}from"./archive-BAVMMAW0.js";import"./preload-helper-Ct5FWWRu.js";/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x={name:"user-plus",size:24,node:[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]]},S=h(x),w={title:"Fusion/Data Display/FusionSelectionBar",component:n,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:`
The bar that appears once something is selected. It says **how many** are selected and offers what you can do with them. It hides itself at 0.

- It shows only the number, not the names of what is selected.
- Actions are \`{ key, label, icon, tone }\`. \`tone: "primary"\` is the main action (green), \`"danger"\` is destructive (red). The bar emits \`action\` with the key, so the page decides what happens.
- \`position\`: \`fixed\` pins it to the bottom of the screen, \`sticky\` sticks it to the bottom of a scrolling area, \`inline\` places it wherever you put it.
- The × clears the selection (\`clear\` event).
- Use the default slot to add anything extra (a menu, a hint).

\`\`\`vue
<FusionSelectionBar
  :count="selected.length"
  :actions="[
    { key: 'send', label: 'Send to client', icon: Send, tone: 'primary' },
    { key: 'delete', label: 'Delete', icon: Trash2, tone: 'danger' },
  ]"
  @action="onAction"
  @clear="selected = []"
/>
\`\`\`
`}}},argTypes:{count:{control:{type:"number",min:0,max:99}},position:{control:"radio",options:["fixed","sticky","inline"]},clearable:{control:"boolean"},label:{control:"text"}}},u=[{key:"send",label:"Send to client",icon:p,tone:"primary"},{key:"delete",label:"Delete",icon:d,tone:"danger"}],s={args:{count:3,position:"inline",actions:u},render:e=>({components:{FusionSelectionBar:n},setup:()=>({args:e}),template:'<div style="padding:32px"><FusionSelectionBar v-bind="args" /></div>'})},o={name:"Plain, primary and danger actions",args:{count:12,position:"inline",label:"tasks selected",actions:[{key:"assign",label:"Assign",icon:S},{key:"copy",label:"Duplicate",icon:y},{key:"archive",label:"Archive",icon:v},{key:"send",label:"Send to client",icon:p,tone:"primary"},{key:"delete",label:"Delete",icon:d,tone:"danger"}]},render:e=>({components:{FusionSelectionBar:n},setup:()=>({args:e}),template:'<div style="padding:32px"><FusionSelectionBar v-bind="args" /></div>'})},i={name:"A disabled action and one that is working",args:{count:2,position:"inline",actions:[{key:"send",label:"Send to client",icon:p,tone:"primary",loading:!0},{key:"copy",label:"Duplicate",icon:y,disabled:!0},{key:"delete",label:"Delete",icon:d,tone:"danger"}]},render:e=>({components:{FusionSelectionBar:n},setup:()=>({args:e}),template:'<div style="padding:32px"><FusionSelectionBar v-bind="args" /></div>'})},c={name:"Appears when something is selected (try it)",render:()=>({components:{FusionSelectionBar:n},setup(){const e=r(0),t=r("Press + to select things");return{count:e,last:t,actions:u,onAction:a=>t.value=`action: ${a} on ${e.value}`}},template:`
<div style="padding:32px;min-height:260px">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:12px">
    <button @click="count++" style="padding:6px 12px">+ select one</button>
    <button @click="count = Math.max(0, count - 1)" style="padding:6px 12px">- deselect one</button>
    <span style="font-size:14px">{{ last }}</span>
  </div>
  <FusionSelectionBar :count="count" :actions="actions" position="sticky" @action="onAction" @clear="count = 0; last = 'cleared'" />
</div>`})},l={name:"With the tree table (tick tasks, the bar appears)",parameters:{layout:"padded"},render:()=>({components:{FusionSelectionBar:n,FusionTreeTable:k,FusionBadge:b},setup(){const e=[{key:"name",label:"Task",minWidth:280},{key:"status",label:"Status",width:160},{key:"due",label:"Due",width:110}],t=[{id:1,name:"Navigation shell",status:"Internal QC",due:"24 Nov"},{id:2,name:"Cashier screen",status:"Internal QC",due:"1 Dec",children:[{id:21,name:"Basket",status:"Internal QC",due:"28 Nov"},{id:22,name:"Payment screen",status:"Working on it",due:"1 Dec"}]},{id:3,name:"API contract",status:"Backlog",due:"19 Nov"},{id:4,name:"Launch checklist",status:"Backlog",due:"12 Dec"}],a=r([]),m=r("");return{columns:e,rows:t,selected:a,note:m,actions:u,onAction:g=>m.value=`${g}: ${a.value.join(", ")}`}},template:`
<div style="height:420px;overflow:auto;position:relative">
  <p style="margin:0 0 8px;font-size:13px">{{ note || 'Tick a task' }}</p>
  <FusionTreeTable :columns="columns" :rows="rows" v-model:selectedIds="selected" :draggableRows="false">
    <template #cell-status="{ value }"><FusionBadge :text="value" size="sm" variant="subtle" /></template>
  </FusionTreeTable>
  <FusionSelectionBar :count="selected.length" :actions="actions" position="sticky" @action="onAction" @clear="selected = []" />
</div>`})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    count: 3,
    position: "inline",
    actions
  },
  render: args => ({
    components: {
      FusionSelectionBar
    },
    setup: () => ({
      args
    }),
    template: \`<div style="padding:32px"><FusionSelectionBar v-bind="args" /></div>\`
  })
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Plain, primary and danger actions",
  args: {
    count: 12,
    position: "inline",
    label: "tasks selected",
    actions: [{
      key: "assign",
      label: "Assign",
      icon: UserPlus
    }, {
      key: "copy",
      label: "Duplicate",
      icon: Copy
    }, {
      key: "archive",
      label: "Archive",
      icon: Archive
    }, {
      key: "send",
      label: "Send to client",
      icon: Send,
      tone: "primary"
    }, {
      key: "delete",
      label: "Delete",
      icon: Trash2,
      tone: "danger"
    }]
  },
  render: args => ({
    components: {
      FusionSelectionBar
    },
    setup: () => ({
      args
    }),
    template: \`<div style="padding:32px"><FusionSelectionBar v-bind="args" /></div>\`
  })
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "A disabled action and one that is working",
  args: {
    count: 2,
    position: "inline",
    actions: [{
      key: "send",
      label: "Send to client",
      icon: Send,
      tone: "primary",
      loading: true
    }, {
      key: "copy",
      label: "Duplicate",
      icon: Copy,
      disabled: true
    }, {
      key: "delete",
      label: "Delete",
      icon: Trash2,
      tone: "danger"
    }]
  },
  render: args => ({
    components: {
      FusionSelectionBar
    },
    setup: () => ({
      args
    }),
    template: \`<div style="padding:32px"><FusionSelectionBar v-bind="args" /></div>\`
  })
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Appears when something is selected (try it)",
  render: () => ({
    components: {
      FusionSelectionBar
    },
    setup() {
      const count = ref(0);
      const last = ref("Press + to select things");
      return {
        count,
        last,
        actions,
        onAction: (k: string) => last.value = \`action: \${k} on \${count.value}\`
      };
    },
    template: \`
<div style="padding:32px;min-height:260px">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:12px">
    <button @click="count++" style="padding:6px 12px">+ select one</button>
    <button @click="count = Math.max(0, count - 1)" style="padding:6px 12px">- deselect one</button>
    <span style="font-size:14px">{{ last }}</span>
  </div>
  <FusionSelectionBar :count="count" :actions="actions" position="sticky" @action="onAction" @clear="count = 0; last = 'cleared'" />
</div>\`
  })
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "With the tree table (tick tasks, the bar appears)",
  parameters: {
    layout: "padded"
  },
  render: () => ({
    components: {
      FusionSelectionBar,
      FusionTreeTable,
      FusionBadge
    },
    setup() {
      const columns = [{
        key: "name",
        label: "Task",
        minWidth: 280
      }, {
        key: "status",
        label: "Status",
        width: 160
      }, {
        key: "due",
        label: "Due",
        width: 110
      }];
      const rows = [{
        id: 1,
        name: "Navigation shell",
        status: "Internal QC",
        due: "24 Nov"
      }, {
        id: 2,
        name: "Cashier screen",
        status: "Internal QC",
        due: "1 Dec",
        children: [{
          id: 21,
          name: "Basket",
          status: "Internal QC",
          due: "28 Nov"
        }, {
          id: 22,
          name: "Payment screen",
          status: "Working on it",
          due: "1 Dec"
        }]
      }, {
        id: 3,
        name: "API contract",
        status: "Backlog",
        due: "19 Nov"
      }, {
        id: 4,
        name: "Launch checklist",
        status: "Backlog",
        due: "12 Dec"
      }];
      const selected = ref<(string | number)[]>([]);
      const note = ref("");
      return {
        columns,
        rows,
        selected,
        note,
        actions,
        onAction: (k: string) => note.value = \`\${k}: \${selected.value.join(", ")}\`
      };
    },
    template: \`
<div style="height:420px;overflow:auto;position:relative">
  <p style="margin:0 0 8px;font-size:13px">{{ note || 'Tick a task' }}</p>
  <FusionTreeTable :columns="columns" :rows="rows" v-model:selectedIds="selected" :draggableRows="false">
    <template #cell-status="{ value }"><FusionBadge :text="value" size="sm" variant="subtle" /></template>
  </FusionTreeTable>
  <FusionSelectionBar :count="selected.length" :actions="actions" position="sticky" @action="onAction" @clear="selected = []" />
</div>\`
  })
}`,...l.parameters?.docs?.source}}};const D=["Default","ManyActions","DisabledAndLoading","AppearsWhenSelected","WithTreeTable"];export{c as AppearsWhenSelected,s as Default,i as DisabledAndLoading,o as ManyActions,l as WithTreeTable,D as __namedExportsOrder,w as default};
