import{c as n,S as l,a7 as c,bv as i}from"./iframe-CyvmX4AN.js";import{S as p}from"./settings-C8HSH5QU.js";import{L as m}from"./layout-dashboard-BDvlbysr.js";import{U as s}from"./users-BxaPexSZ.js";import{M as u}from"./monitor-BE26k6au.js";import{S as o}from"./sliders-horizontal-BsjgzwBZ.js";import{S as d}from"./shield-check-BLKZPXog.js";import"./preload-helper-Ct5FWWRu.js";/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h={name:"key-round",size:24,node:[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]},g=n(h);/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v={name:"life-buoy",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m4.93 4.93 4.24 4.24",key:"1ymg45"}],["path",{d:"m14.83 9.17 4.24-4.24",key:"1cb5xl"}],["path",{d:"m14.83 14.83 4.24 4.24",key:"q42g0n"}],["path",{d:"m9.17 14.83-4.24 4.24",key:"bqpfvv"}],["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}]]},b=n(v);/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f={name:"pound-sterling",size:24,node:[["path",{d:"M18 7c0-5.333-8-5.333-8 0",key:"1prm2n"}],["path",{d:"M10 7v14",key:"18tmcs"}],["path",{d:"M6 21h12",key:"4dkmi1"}],["path",{d:"M6 13h10",key:"ybwr4a"}]]},y=n(f);/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S={name:"user-cog",size:24,node:[["path",{d:"M10 15H6a4 4 0 0 0-4 4v2",key:"1nfge6"}],["path",{d:"m14.305 16.53.923-.382",key:"1itpsq"}],["path",{d:"m15.228 13.852-.923-.383",key:"eplpkm"}],["path",{d:"m16.852 12.228-.383-.923",key:"13v3q0"}],["path",{d:"m16.852 17.772-.383.924",key:"1i8mnm"}],["path",{d:"m19.148 12.228.383-.923",key:"1q8j1v"}],["path",{d:"m19.53 18.696-.382-.924",key:"vk1qj3"}],["path",{d:"m20.772 13.852.924-.383",key:"n880s0"}],["path",{d:"m20.772 16.148.924.383",key:"1g6xey"}],["circle",{cx:"18",cy:"15",r:"3",key:"gjjjvw"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]]},k=n(S),_={title:"Fusion/Navigation/FusionSidebarShell",component:i,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:'\n**FusionSidebarShell** is the two-tier app sidebar: an icon **rail** (sections, plus bottom actions and the user) and a **panel** that shows the active section\'s links. It is config-driven, so every Skkido app can reuse it by passing its own sections.\n\nIt does not depend on a router. Links render real `href`s and emit `navigate`, so use `router.push` (vue-router, Inertia…) in the handler.\n\n### Example\n\n```vue\n<FusionSidebarShell\n  :sections="sections"\n  :pinned="[{ label: \'Dashboard\', path: \'/admin/dashboard\', icon: LayoutDashboard }]"\n  :activePath="route.path"\n  :bottomActions="[{ name: \'search\', label: \'Search\', icon: Search }, { name: \'settings\', label: \'Settings\', icon: Settings, onClick: goSettings }]"\n  footer="HQ v1.0.0"\n  @navigate="(item) => router.push(item.path)"\n  @search="openSearch"\n>\n  <template #user><FuAvatar name="CT" size="sm" /></template>\n</FusionSidebarShell>\n```\n\n### Collapsing\nThe panel can be folded away so only the rail remains: use the button in the panel header, or click the active section\'s rail icon. Clicking any section icon (or the expand button at the bottom of the rail) opens it again. Bind `v-model:collapsed` to control or persist it; set `:collapsible="false"` to turn it off.\n\n### Theming\nColours follow the same brand tokens as **FusionSidebar**: the rail uses `--fu-brand-background`, active/hover rail icons use the amber `--fu-brand-secondary-*` chip, and the panel is a slightly lighter shade of the rail, so every app\'s navigation matches. Override per app with `--fu-nav-rail-bg`, `--fu-nav-rail-active-bg`, `--fu-nav-accent`, `--fu-nav-panel-bg`, `--fu-nav-panel-text`, `--fu-nav-panel-muted`, `--fu-nav-panel-hover`, `--fu-nav-panel-active-bg`, `--fu-nav-panel-border`, `--fu-nav-panel-accent`.\n\n### Logo\nPass `logoSrc` (e.g. your brand mark) for the image at the top of the rail, or use the `logo` slot for anything custom. Without either, `logoText` shows in a tile.\n\n### Type scale\nEvery text level has its own size and weight variable. Set them on the shell or a parent:\n\n| Level | Size | Weight |\n|---|---|---|\n| Panel title | `--fu-nav-title-size` (16px) | `--fu-nav-title-weight` (600) |\n| Panel summary | `--fu-nav-summary-size` (13px) | `--fu-nav-summary-weight` (400) |\n| Links | `--fu-nav-item-size` (14px) | `--fu-nav-item-weight` (400), active: `--fu-nav-item-active-weight` (500) |\n| Link counts | `--fu-nav-count-size` (13px) | `--fu-nav-count-weight` (400) |\n| Group headings | `--fu-nav-group-size` (13px) | `--fu-nav-group-weight` (400) |\n| Search box | `--fu-nav-search-size` (14px) | n/a |\n| Footer | `--fu-nav-footer-size` (11px) | n/a |\n\nInactive link text uses `--fu-nav-panel-item-text`, active links use `--fu-nav-panel-text`.\n\n### Slots\n`logo`, `user` (bottom of rail), `panel-header`, `panel-header-action`, `search`, `footer`, default (extra content under the groups).\n        '}}}},x=[{name:"customers",label:"Customers",icon:s,title:"Customers",summary:"756 users · 654 workspaces",groups:[{title:"Customers",items:[{label:"Users",path:"/admin/users",icon:s,count:756},{label:"Workspaces",path:"/admin/workspaces",icon:u,count:654},{label:"Billing & Pricing",path:"/admin/billing-and-pricing",icon:y}]}]},{name:"support",label:"Support",icon:b,badge:12,summary:"12 open tickets",groups:[{title:"Support",items:[{label:"Logs",path:"/admin/logs",icon:c}]}]},{name:"platform",label:"Platform",icon:o,groups:[{title:"Platform",items:[{label:"Platform Settings",path:"/admin/platform-settings",icon:o}]}]},{name:"access",label:"Access",icon:g,groups:[{title:"Access",items:[{label:"Admin Users",path:"/admin/admin-users",icon:k},{label:"Roles & Permissions",path:"/admin/permissions-and-settings",icon:d}]}]}],e={render:r=>({components:{FusionSidebarShell:i},setup:()=>({args:r}),template:'<div style="height:640px"><FusionSidebarShell v-bind="args" /></div>'}),args:{sections:x,pinned:[{label:"Dashboard",path:"/admin/dashboard",icon:m}],activePath:"/admin/users",bottomActions:[{name:"search",label:"Search",icon:l},{name:"settings",label:"Settings",icon:p}],footer:"HQ v1.0.0"}},a={...e,args:{...e.args,collapsed:!0}},t={...e,args:{...e.args,activePath:"/admin/logs"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FusionSidebarShell
    },
    setup: () => ({
      args
    }),
    template: \`<div style="height:640px"><FusionSidebarShell v-bind="args" /></div>\`
  }),
  args: {
    sections,
    pinned: [{
      label: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard
    }],
    activePath: "/admin/users",
    bottomActions: [{
      name: "search",
      label: "Search",
      icon: Search
    }, {
      name: "settings",
      label: "Settings",
      icon: Settings
    }],
    footer: "HQ v1.0.0"
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    collapsed: true
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    activePath: "/admin/logs"
  }
}`,...t.parameters?.docs?.source}}};const M=["Default","Collapsed","SupportActive"];export{a as Collapsed,e as Default,t as SupportActive,M as __namedExportsOrder,_ as default};
