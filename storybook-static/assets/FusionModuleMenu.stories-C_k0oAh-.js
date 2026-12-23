import{c as k,a_ as b,j as y,a$ as h,b0 as S,r as v}from"./iframe-CyvmX4AN.js";import{L as p}from"./layout-dashboard-BDvlbysr.js";import{K as e,M as f}from"./message-square-QVdokciU.js";import{C as a}from"./calendar-B1Tlxr_m.js";import{M as w}from"./moon-C3gXvTvq.js";import"./preload-helper-Ct5FWWRu.js";/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F={name:"list-todo",size:24,node:[["path",{d:"M13 5h8",key:"a7qcls"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 19h8",key:"c3s6r1"}],["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["rect",{x:"3",y:"4",width:"6",height:"6",rx:"1",key:"cif1o7"}]]},m=k(F),R={title:"Fusion/Navigation/FusionModuleMenu",component:h,tags:["autodocs"],parameters:{docs:{description:{component:'\n### **FusionModuleMenu**\n\nThe `FusionModuleMenu` component displays a **vertical navigation menu** used inside module layouts\n(like CRM, Projects, or HR).\n\nEach menu item can include an icon and label, automatically highlighting the currently active route.\n\nUse this inside your `AppShell`’s `#module-menu` slot to render a context-specific sidebar.\n\n---\n\n#### Two menu states: flat vs. grouped\n\n`FusionModuleMenu` renders in one of two states depending on which prop you pass. They are mutually\nexclusive — when `groups` is set, it wins and `items` is ignored.\n\n**1. Flat state (`items`)** — a single, unsectioned list. No title, no divider. Use this for a simple\nmodule sidebar like CRM or Projects (see `Default` / `EnquiriesActive` stories).\n\n```vue\n<template>\n  <AppShell>\n    <template #module-menu>\n      <FusionModuleMenu :items="crmMenu" :activePath="route.path" />\n    </template>\n    <RouterView />\n  </AppShell>\n</template>\n\n<script setup lang="ts">\nimport { useRoute } from "vue-router";\nimport { LayoutDashboard, User, Users, FileText } from "@lucide/vue";\n\nconst route = useRoute();\n\nconst crmMenu = [\n  { label: "Dashboard", path: "/crm/dashboard", icon: LayoutDashboard },\n  { label: "Leads", path: "/crm/leads", icon: User },\n  { label: "Clients", path: "/crm/clients", icon: Users },\n  { label: "Proposals", path: "/crm/proposals", icon: FileText },\n];\n<\/script>\n```\n\n**2. Grouped state (`groups`)** — one or more labelled sections, each with its own `items`. A\ndivider rule is shown above a group automatically whenever it has a `title`, except the first\ngroup (set `divider: false` on a group to suppress it). Use this when the sidebar has multiple\nsections, like the Desk sidebar\'s "Desk" / "Attention states" split (see `WithGroups` story).\n\n```vue\n<template>\n  <AppShell>\n    <template #module-menu>\n      <FusionModuleMenu :groups="deskGroups" :activePath="route.path" />\n    </template>\n    <RouterView />\n  </AppShell>\n</template>\n\n<script setup lang="ts">\nimport { useRoute } from "vue-router";\nimport { Home, Target, Clock, AlertTriangle, Eye } from "@lucide/vue";\n\nconst route = useRoute();\n\nconst deskGroups = [\n  {\n    title: "Desk",\n    items: [\n      { label: "Home", path: "/desk/home", icon: Home },\n      { label: "Client intelligence", path: "/desk/clients", icon: Target, badge: 2, badgeTheme: "fu-badge--danger-subtle" },\n      { label: "Follow-ups", path: "/desk/follow-ups", icon: Clock, badge: 4, badgeTheme: "fu-badge--warning-subtle" },\n    ],\n  },\n  {\n    title: "Attention states",\n    items: [\n      { label: "At risk", path: "/desk/at-risk", icon: AlertTriangle, badge: 2, badgeTheme: "fu-badge--danger-subtle" },\n      { label: "Needs attention", path: "/desk/needs-attention", icon: Eye, badge: 3, badgeTheme: "fu-badge--warning-subtle" },\n    ],\n  },\n];\n<\/script>\n```\n\n---\n\n#### Props\n| Prop | Type | Description |\n|------|------|-------------|\n| `items` | `MenuItem[]?` | Flat list of navigation entries. Ignored when `groups` is passed. |\n| `groups` | `MenuGroup[]?` | Sectioned entries, each with an optional `title` and `divider`. Use this instead of `items` for grouped menus. |\n| `activePath` | `string?` | The currently active route path (used to highlight the item) |\n\n#### MenuGroup fields\n| Field | Type | Description |\n|-------|------|-------------|\n| `title` | `string?` | Section label rendered above the group, e.g. `"DESK"` or `"ATTENTION STATES"` |\n| `divider` | `boolean?` | Shows a horizontal rule above the group. Defaults to `true` when the group has a title (except the first group) — set `false` to show just the label with no rule. |\n| `items` | `MenuItem[]` | The items in this group |\n\n#### MenuItem badge fields\n| Field | Type | Description |\n|-------|------|-------------|\n| `badge` | `string \\| number` | Count or label rendered on the right of the item, e.g. `2`, `"99+"` |\n| `badgeTheme` | `string` | A `FusionBadge` `themeClass`, e.g. `"fu-badge--danger-subtle"` or `"fu-badge--warning-subtle"`. Defaults to `"fu-badge--danger-subtle"` when a badge is set but no theme is given. |\n\n```ts\nconst desktMenu = [\n  { label: "Client intelligence", path: "/desk/clients", badge: 2, badgeTheme: "fu-badge--danger-subtle" },\n  { label: "Follow-ups", path: "/desk/follow-ups", badge: 4, badgeTheme: "fu-badge--warning-subtle" },\n];\n```\n\n---\n\n####  Features\n- Scrollable vertical list with hover and active states\n- Works seamlessly with Vue Router\n- Fully composable — accepts any Vue icon component (e.g., Lucide icons)\n- Optional badge/count per item, with a selectable color via `badgeTheme`\n- Shows a fallback message (“No menu items”) when list is empty\n- Optional `header` slot rendered above the list\n- Optional built-in search (`searchable`) with `/` shortcut, label-filter fallback and a `search-results` slot\n\n---\n\n#### Search props\n| Prop | Type | Default | Description |\n|------|------|---------|-------------|\n| `searchable` | `boolean` | `false` | Show a search input at the top of the menu |\n| `search` | `string` | `""` | Current query, use with `v-model:search` |\n| `searchPlaceholder` | `string` | `"Search"` | Placeholder, also the input\'s aria-label |\n| `searchShortcut` | `string \\| null` | `"/"` | Key that focuses the search; `null` disables it |\n| `hideItems` | `boolean` | `false` | Hide the item list (for custom search in the `header` slot) |\n\n**Header slot** — any content above the list, inside the menu padding:\n\n```vue\n<FusionModuleMenu :items="items" :activePath="route.path">\n  <template #header>\n    <strong>Settings</strong>\n  </template>\n</FusionModuleMenu>\n```\n\n**Searchable with the built-in label filter** — no extra code needed:\n\n```vue\n<FusionModuleMenu\n  v-model:search="query"\n  :groups="groups"\n  :activePath="route.path"\n  searchable\n  searchPlaceholder="Search settings"\n/>\n```\n\n**Searchable with custom results** — the `search-results` slot replaces the list while the query is not empty.\nArrow keys and Enter bubble from the input so your results can handle them. Pass `:searchShortcut="null"` to turn off the `/` shortcut.\n\n```vue\n<FusionModuleMenu\n  v-model:search="query"\n  :activePath="activePath"\n  :items="items"\n  searchable\n  searchPlaceholder="Search settings"\n  searchShortcut="/"\n>\n  <template #search-results="{ query }">\n    <SettingsSearchResults :query="query" @select="query = \'\'" />\n  </template>\n</FusionModuleMenu>\n```\n\nEmits `update:search` and `search-keydown`. Slots: `header`, `search-results` (`{ query }`), default. Exposes `focusSearch()`.\n        '}}},argTypes:{activePath:{control:"select",options:["/dashboard","/enquiries","/calendar","/users"],description:"Currently active route path (to highlight the correct item)."},items:{control:"object",description:"Array of menu items with `label`, `path`, and optional Lucide `icon` component."},groups:{control:"object",description:"Array of `{ title?, divider?, items }` groups. Takes priority over `items` when set."},searchable:{control:"boolean",description:"Show a search input at the top of the menu."},search:{control:"text",description:"Current query. Use with `v-model:search`."},searchPlaceholder:{control:"text",description:"Placeholder text, also used as the aria-label."},searchShortcut:{control:"text",description:"Key that focuses the search from anywhere. `null` disables it."},hideItems:{control:"boolean",description:"Hide the item list."}}},M=[{label:"Dashboard",path:"/dashboard",icon:p},{label:"Tasks",path:"/enquiries",icon:m},{label:"Boards",path:"/calendar",icon:e},{label:"Calendar",path:"/users",icon:a},{label:"Boards",path:"/calendar",icon:e},{label:"Calendar",path:"/users",icon:a},{label:"Boards",path:"/calendar",icon:e},{label:"Calendar",path:"/users",icon:a},{label:"Boards",path:"/calendar",icon:e},{label:"Calendar",path:"/users",icon:a},{label:"Boards",path:"/calendar",icon:e},{label:"Calendar",path:"/users",icon:a},{label:"Boards",path:"/calendar",icon:e},{label:"Calendar",path:"/users",icon:a},{label:"Boards",path:"/calendar",icon:e},{label:"Calendar",path:"/users",icon:a},{label:"Boards",path:"/calendar",icon:e},{label:"Calendar",path:"/users",icon:a},{label:"Boards",path:"/calendar",icon:e},{label:"Calendar",path:"/users",icon:a},{label:"Boards",path:"/calendar",icon:e},{label:"Calendar",path:"/users",icon:a},{label:"Boards",path:"/calendar",icon:e},{label:"Calendar",path:"/users",icon:a},{label:"Boards",path:"/calendar",icon:e},{label:"Calendar",path:"/users",icon:a},{label:"Boards",path:"/calendar",icon:e},{label:"Calendar",path:"/users",icon:a}],r={args:{items:M,activePath:"/dashboard/m3e3e3e/here"}},n={args:{items:M,activePath:"/enquiries"}},o={args:{items:[]}},P=[{label:"Home",path:"/desk/home",icon:p},{label:"Client intelligence",path:"/desk/clients",icon:m,badge:2,badgeTheme:"fu-badge--danger-subtle"},{label:"Follow-ups",path:"/desk/follow-ups",icon:a,badge:4,badgeTheme:"fu-badge--warning-subtle"},{label:"Activity feed",path:"/desk/activity",icon:f},{label:"Upcoming",path:"/desk/upcoming",icon:e}],l={args:{items:P,activePath:"/desk/clients"}},C=[{title:"Desk",items:[{label:"Home",path:"/desk/home",icon:f},{label:"Client intelligence",path:"/desk/clients",icon:e,badge:2,badgeTheme:"fu-badge--danger-subtle"},{label:"Follow-ups",path:"/desk/follow-ups",icon:a,badge:4,badgeTheme:"fu-badge--warning-subtle"},{label:"Activity feed",path:"/desk/activity",icon:m},{label:"Upcoming",path:"/desk/upcoming",icon:p}]},{title:"Attention states",items:[{label:"At risk",path:"/desk/at-risk",icon:S,badge:2,badgeTheme:"fu-badge--danger-subtle"},{label:"Needs attention",path:"/desk/needs-attention",icon:b,badge:3,badgeTheme:"fu-badge--warning-subtle"},{label:"Active",path:"/desk/active",icon:y},{label:"Dormant",path:"/desk/dormant",icon:w}]}],i={name:"With grouped sections",args:{groups:C,activePath:"/desk/clients"}},g=[{title:"Workspace",items:[{label:"Company",path:"/settings/company",icon:p},{label:"Branding",path:"/settings/branding",icon:b},{label:"Billing",path:"/settings/billing",icon:y}]},{title:"CRM",items:[{label:"Pipelines",path:"/settings/pipelines",icon:e},{label:"Lead sources",path:"/settings/lead-sources",icon:m}]},{title:"Calendar",items:[{label:"Availability",path:"/settings/availability",icon:a}]}],c={name:"With header slot",render:t=>({components:{FusionModuleMenu:h},setup:()=>({args:t}),template:`
      <FusionModuleMenu v-bind="args">
        <template #header>
          <strong style="font-size: 14px;">Settings</strong>
        </template>
      </FusionModuleMenu>`}),args:{groups:g,activePath:"/settings/company"}},s={name:"Searchable (fallback filter)",render:t=>({components:{FusionModuleMenu:h},setup:()=>({args:t,query:v("")}),template:'<FusionModuleMenu v-bind="args" v-model:search="query" />'}),args:{groups:g,activePath:"/settings/company",searchable:!0,searchPlaceholder:"Search settings"}},u={name:"Searchable (custom results)",render:t=>({components:{FusionModuleMenu:h},setup:()=>({args:t,query:v("")}),template:`
      <FusionModuleMenu v-bind="args" v-model:search="query">
        <template #search-results="{ query: q }">
          <ul style="list-style: none; margin: 0; padding: 0 8px;">
            <li style="padding: 4px 0;">Workspace · Company · {{ q }}</li>
            <li style="padding: 4px 0;">CRM · Pipelines · {{ q }}</li>
            <li style="padding: 4px 0;">Users · Roles · {{ q }}</li>
          </ul>
        </template>
      </FusionModuleMenu>`}),args:{groups:g,searchable:!0,searchPlaceholder:"Search settings"}},d={name:"Shortcut disabled",render:s.render,args:{groups:g,searchable:!0,searchShortcut:null}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    items: sampleItems,
    activePath: "/dashboard/m3e3e3e/here"
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    items: sampleItems,
    activePath: "/enquiries"
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    items: []
  }
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    items: deskItems,
    activePath: "/desk/clients"
  }
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "With grouped sections",
  args: {
    groups: deskGroups,
    activePath: "/desk/clients"
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "With header slot",
  render: args => ({
    components: {
      FusionModuleMenu
    },
    setup: () => ({
      args
    }),
    template: \`
      <FusionModuleMenu v-bind="args">
        <template #header>
          <strong style="font-size: 14px;">Settings</strong>
        </template>
      </FusionModuleMenu>\`
  }),
  args: {
    groups: searchGroups,
    activePath: "/settings/company"
  }
}`,...c.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Searchable (fallback filter)",
  render: args => ({
    components: {
      FusionModuleMenu
    },
    setup: () => ({
      args,
      query: ref("")
    }),
    template: \`<FusionModuleMenu v-bind="args" v-model:search="query" />\`
  }),
  args: {
    groups: searchGroups,
    activePath: "/settings/company",
    searchable: true,
    searchPlaceholder: "Search settings"
  }
}`,...s.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Searchable (custom results)",
  render: args => ({
    components: {
      FusionModuleMenu
    },
    setup: () => ({
      args,
      query: ref("")
    }),
    template: \`
      <FusionModuleMenu v-bind="args" v-model:search="query">
        <template #search-results="{ query: q }">
          <ul style="list-style: none; margin: 0; padding: 0 8px;">
            <li style="padding: 4px 0;">Workspace · Company · {{ q }}</li>
            <li style="padding: 4px 0;">CRM · Pipelines · {{ q }}</li>
            <li style="padding: 4px 0;">Users · Roles · {{ q }}</li>
          </ul>
        </template>
      </FusionModuleMenu>\`
  }),
  args: {
    groups: searchGroups,
    searchable: true,
    searchPlaceholder: "Search settings"
  }
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Shortcut disabled",
  render: SearchableFallback.render,
  args: {
    groups: searchGroups,
    searchable: true,
    searchShortcut: null
  }
}`,...d.parameters?.docs?.source}}};const E=["Default","EnquiriesActive","Empty","WithBadges","WithGroups","WithHeaderSlot","SearchableFallback","SearchableCustomResults","ShortcutDisabled"];export{r as Default,o as Empty,n as EnquiriesActive,u as SearchableCustomResults,s as SearchableFallback,d as ShortcutDisabled,l as WithBadges,i as WithGroups,c as WithHeaderSlot,E as __namedExportsOrder,R as default};
