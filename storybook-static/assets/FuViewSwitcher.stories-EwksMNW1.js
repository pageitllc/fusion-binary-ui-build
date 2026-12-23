import{c as d,ba as t,aL as p,r}from"./iframe-CyvmX4AN.js";import{B as m}from"./building-complex-CQDlH5FR.js";import{A as u}from"./archive-BAVMMAW0.js";import{U as h}from"./users-BxaPexSZ.js";import"./preload-helper-Ct5FWWRu.js";/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v={name:"user-check",size:24,node:[["path",{d:"m16 11 2 2 4-4",key:"9rsbq5"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]]},w=d(v),V={title:"Fusion/Navigation/FuViewSwitcher",component:t,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:'\n### **FuViewSwitcher**\n\nA compact picker for list pages whose records are split into **views that are never shown together**,\nfor example Companies / Archived / All, or Open / Converted / Archived leads.\n\nThe button shows the current view with its icon and count. Clicking it opens a menu with a heading,\none row per view (icon, label, count) and a tick on the active one.\n\n---\n\n#### How to use it\n\n`FuViewSwitcher` is registered globally by the Fusion plugin, so there is nothing to import in an app.\n\n```vue\n<template>\n  <FuViewSwitcher\n    v-model="currentView"\n    :views="views"\n    heading="Company views"\n    ariaLabel="Company views"\n  />\n</template>\n\n<script setup>\nimport { computed, ref } from "vue";\nimport { Archive, Building2, List } from "@lucide/vue";\n\nconst currentView = ref("active");\n\n// Build it as a computed so the counts stay live\nconst views = computed(() => [\n  { key: "active", label: "Companies", icon: Building2, color: "#2563eb", count: activeCount.value },\n  { key: "archived", label: "Archived", icon: Archive, color: "#a8631f", count: archivedCount.value },\n  { key: "all", label: "All, incl. archived", icon: List, count: totalCount.value },\n]);\n<\/script>\n```\n\n---\n\n#### View shape\n\n| Field | Type | Description |\n|------|------|-------------|\n| `key` | `string` | Required and unique. This is the value `v-model` holds. |\n| `label` | `string` | Label in the menu. |\n| `title` | `string` | Label on the button. Falls back to `label`. |\n| `icon` | Lucide component | Shown on the button and in the menu. |\n| `color` | `string` | Icon colour, any CSS colour. |\n| `count` | `number` | Hidden when `null` or `undefined`. |\n| `description` | `string` | Muted second line in the menu. |\n| `disabled` | `boolean` | Greys the row out and stops it being picked. |\n\n#### Props\n\n| Prop | Type | Default | Description |\n|------|------|---------|-------------|\n| `modelValue` | `string` | `null` | Key of the active view (use `v-model`). |\n| `views` | `FuView[]` | required | The views to list. |\n| `heading` | `string` | `"Views"` | Small uppercase heading at the top of the menu. Pass `""` to hide it. |\n| `align` | `"left" \\| "right"` | `"left"` | Which edge of the button the menu lines up with. |\n| `hideZeroCounts` | `boolean` | `false` | Hide a count when it is 0. |\n| `disabled` | `boolean` | `false` | Disables the button. |\n| `placeholder` | `string` | `"Select view"` | Button text when no view matches `modelValue`. |\n| `ariaLabel` | `string` | `"List views"` | Accessible name for the menu. |\n\n**Events:** `update:modelValue` (the new key) and `change` (the whole view object).\n\n**Slot:** `#footer="{ close }"` adds extra rows under a divider, e.g. saved views.\n\n**Keyboard:** Enter, Space or the arrow keys open the menu. Up, Down, Home and End move, Esc closes.\n'}}},argTypes:{align:{control:"inline-radio",options:["left","right"]},heading:{control:"text"},hideZeroCounts:{control:"boolean"},disabled:{control:"boolean"}}},l=[{key:"active",label:"Companies",icon:m,color:"#2563eb",count:8},{key:"archived",label:"Archived",icon:u,color:"#a8631f",count:0},{key:"all",label:"All, incl. archived",icon:p,count:8}],i={args:{views:l,heading:"Company views",ariaLabel:"Company views"},render:e=>({components:{FuViewSwitcher:t},setup(){const n=r("active");return{args:e,current:n}},template:'<div style="min-height: 18rem"><FuViewSwitcher v-model="current" v-bind="args" /></div>'})},o={args:{heading:"People views",views:[{key:"active",label:"People",icon:h,color:"#2563eb",count:24,description:"Everyone you work with"},{key:"clients",label:"Clients",icon:w,color:"#16794c",count:9,description:"People with a signed deal"},{key:"archived",label:"Archived",icon:u,color:"#a8631f",count:3}]},render:e=>({components:{FuViewSwitcher:t},setup(){const n=r("active");return{args:e,current:n}},template:'<div style="min-height: 20rem"><FuViewSwitcher v-model="current" v-bind="args" /></div>'})},s={args:{views:l,heading:"Company views",hideZeroCounts:!0},render:e=>({components:{FuViewSwitcher:t},setup(){const n=r("active");return{args:e,current:n}},template:'<div style="min-height: 18rem"><FuViewSwitcher v-model="current" v-bind="args" /></div>'})},a={args:{views:l,heading:"Company views",align:"right"},render:e=>({components:{FuViewSwitcher:t},setup(){const n=r("all");return{args:e,current:n}},template:'<div style="min-height: 18rem; display: flex; justify-content: flex-end"><FuViewSwitcher v-model="current" v-bind="args" /></div>'})},c={args:{views:l,heading:"Company views"},render:e=>({components:{FuViewSwitcher:t},setup(){const n=r("active");return{args:e,current:n}},template:`
      <div style="min-height: 20rem">
        <FuViewSwitcher v-model="current" v-bind="args">
          <template #footer="{ close }">
            <button type="button" style="padding: .5rem .625rem; border: 0; background: none; font: inherit; cursor: pointer" @click="close()">
              Save current view…
            </button>
          </template>
        </FuViewSwitcher>
      </div>`})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    views: companyViews,
    heading: "Company views",
    ariaLabel: "Company views"
  },
  render: args => ({
    components: {
      FuViewSwitcher
    },
    setup() {
      const current = ref("active");
      return {
        args,
        current
      };
    },
    template: \`<div style="min-height: 18rem"><FuViewSwitcher v-model="current" v-bind="args" /></div>\`
  })
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    heading: "People views",
    views: [{
      key: "active",
      label: "People",
      icon: Users,
      color: "#2563eb",
      count: 24,
      description: "Everyone you work with"
    }, {
      key: "clients",
      label: "Clients",
      icon: UserCheck,
      color: "#16794c",
      count: 9,
      description: "People with a signed deal"
    }, {
      key: "archived",
      label: "Archived",
      icon: Archive,
      color: "#a8631f",
      count: 3
    }]
  },
  render: args => ({
    components: {
      FuViewSwitcher
    },
    setup() {
      const current = ref("active");
      return {
        args,
        current
      };
    },
    template: \`<div style="min-height: 20rem"><FuViewSwitcher v-model="current" v-bind="args" /></div>\`
  })
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    views: companyViews,
    heading: "Company views",
    hideZeroCounts: true
  },
  render: args => ({
    components: {
      FuViewSwitcher
    },
    setup() {
      const current = ref("active");
      return {
        args,
        current
      };
    },
    template: \`<div style="min-height: 18rem"><FuViewSwitcher v-model="current" v-bind="args" /></div>\`
  })
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    views: companyViews,
    heading: "Company views",
    align: "right"
  },
  render: args => ({
    components: {
      FuViewSwitcher
    },
    setup() {
      const current = ref("all");
      return {
        args,
        current
      };
    },
    template: \`<div style="min-height: 18rem; display: flex; justify-content: flex-end"><FuViewSwitcher v-model="current" v-bind="args" /></div>\`
  })
}`,...a.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    views: companyViews,
    heading: "Company views"
  },
  render: args => ({
    components: {
      FuViewSwitcher
    },
    setup() {
      const current = ref("active");
      return {
        args,
        current
      };
    },
    template: \`
      <div style="min-height: 20rem">
        <FuViewSwitcher v-model="current" v-bind="args">
          <template #footer="{ close }">
            <button type="button" style="padding: .5rem .625rem; border: 0; background: none; font: inherit; cursor: pointer" @click="close()">
              Save current view…
            </button>
          </template>
        </FuViewSwitcher>
      </div>\`
  })
}`,...c.parameters?.docs?.source}}};const k=["Default","WithDescriptions","HideZeroCounts","AlignRight","WithFooter"];export{a as AlignRight,i as Default,s as HideZeroCounts,o as WithDescriptions,c as WithFooter,k as __namedExportsOrder,V as default};
