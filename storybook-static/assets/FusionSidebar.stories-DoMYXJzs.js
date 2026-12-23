import{c as s,bu as h}from"./iframe-CyvmX4AN.js";import{C as d}from"./calendar-B1Tlxr_m.js";import"./preload-helper-Ct5FWWRu.js";/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g={name:"banknote",size:24,node:[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M6 12h.01M18 12h.01",key:"113zkx"}]]},i=s(g);/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y={name:"folder-kanban",size:24,node:[["path",{d:"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z",key:"1fr9dc"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M12 10v2",key:"hh53o1"}],["path",{d:"M16 10v6",key:"1d6xys"}]]},m=s(y);/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k={name:"git-merge",size:24,node:[["circle",{cx:"18",cy:"18",r:"3",key:"1xkwt0"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M6 21V9a9 9 0 0 0 9 9",key:"7kw0sc"}]]},u=s(k);/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M={name:"shell",size:24,node:[["path",{d:"M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44",key:"1cn552"}]]},p=s(M),S={title:"Fusion/Navigation/FusionSidebar",component:h,tags:["autodocs"],parameters:{docs:{description:{component:`
**FusionSidebar** is a vertical navigation component for switching between application modules.

### Example usage (with Vue Router)

\`\`\`vue
<template>
  <AppShell>
    <template #modules-sidebar>
      <FusionSidebar
        :modules="modules"
        :activeModule="activeModule"
        :hideLabels="false"
        backgroundColor="var(--fu-brand-surface)"
        borderRadius="16px"
        @select="onSelectModule"
      />
    </template>
  </AppShell>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import FusionSidebar from "@/components/FusionSidebar.vue";
import { Shell, GitMerge, FolderKanban, Banknote, Calendar } from "@lucide/vue";

const router = useRouter();
const route = useRoute();

const modules = [
  { name: "desk", label: "Desk", icon: Shell, count: 1, routeName: "DESK" },
  { name: "crm", label: "CRM", icon: GitMerge, routeName: "CRM" },
  { name: "project", label: "Project", icon: FolderKanban, routeName: "ProjectHome" },
  { name: "accounting", label: "Account", icon: Banknote, routeName: "AccountingHome" },
  { name: "calendar", label: "Calendar", icon: Calendar, routeName: "CALENDAR" },
];

const activeModule = computed(() => {
  const matchedNames = route.matched.map(r => r.name);
  return modules.find(m => matchedNames.includes(m.routeName))?.name || null;
});

function onSelectModule(mod) {
  if (mod.routeName) router.push({ name: mod.routeName });
}
<\/script>
\`\`\`

### Notes

- \`activeModule\` refers to the **module name**.
- \`hideLabels\` collapses the sidebar to icon-only mode. Labels appear as tooltips on hover to the right of each item.
- Each module can include a \`routeName\` to navigate to a Vue Router route.
- The sidebar emits the full module object on \`@select\`.
        `}}},argTypes:{modules:{description:"List of sidebar modules.",control:!1,table:{type:{summary:"{ name: string; label: string; icon: Component; count?: number }[]"}}},activeModule:{description:"Name of the currently active module.",control:"select",options:["mydesk","project","crm","accounting","calendar"],table:{type:{summary:"string"}}},hideLabels:{description:"When `true`, hides the text labels and shows them as tooltips on hover instead. Useful for compact/collapsed sidebar layouts.",control:"boolean",table:{defaultValue:{summary:"false"}}},backgroundColor:{description:"Background color of the sidebar.",control:"text",table:{defaultValue:{summary:"var(--fu-brand-background)"}}},borderRadius:{description:"Border radius applied to the sidebar container.",control:"text",table:{defaultValue:{summary:"0px"}}},onSelect:{description:"Emitted when a module is clicked.",table:{category:"Events",type:{summary:"(module) => void"}}}}},l=[{name:"mydesk",label:"Desk",icon:p,count:1},{name:"project",label:"Project",icon:m},{name:"crm",label:"CRM",icon:u},{name:"accounting",label:"Account",icon:i},{name:"calendar",label:"Calendar",icon:d}],e={args:{modules:l,activeModule:"mydesk",hideLabels:!1,onSelect:b=>console.log("select:",b)}},a={name:"Icon Only (hideLabels)",args:{modules:l,activeModule:"mydesk",hideLabels:!0}},o={args:{modules:l,activeModule:"project",hideLabels:!1}},n={args:{modules:[{name:"mydesk",label:"Desk",icon:p,count:12},{name:"project",label:"Project",icon:m,count:3},{name:"crm",label:"CRM",icon:u,count:120},{name:"accounting",label:"Account",icon:i},{name:"calendar",label:"Calendar",icon:d,count:1}],activeModule:"crm",hideLabels:!1}},t={name:"With Badges (Icon Only)",args:{modules:[{name:"mydesk",label:"Desk",icon:p,count:12},{name:"project",label:"Project",icon:m,count:3},{name:"crm",label:"CRM",icon:u,count:120},{name:"accounting",label:"Account",icon:i},{name:"calendar",label:"Calendar",icon:d,count:1}],activeModule:"crm",hideLabels:!0}},r={args:{modules:l,activeModule:"crm",backgroundColor:"#020617",borderRadius:"20px",hideLabels:!1}},c={args:{modules:[],hideLabels:!1}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    modules: sampleModules,
    activeModule: "mydesk",
    hideLabels: false,
    onSelect: module => console.log("select:", module)
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "Icon Only (hideLabels)",
  args: {
    modules: sampleModules,
    activeModule: "mydesk",
    hideLabels: true
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    modules: sampleModules,
    activeModule: "project",
    hideLabels: false
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    modules: [{
      name: "mydesk",
      label: "Desk",
      icon: Shell,
      count: 12
    }, {
      name: "project",
      label: "Project",
      icon: FolderKanban,
      count: 3
    }, {
      name: "crm",
      label: "CRM",
      icon: GitMerge,
      count: 120
    }, {
      name: "accounting",
      label: "Account",
      icon: Banknote
    }, {
      name: "calendar",
      label: "Calendar",
      icon: Calendar,
      count: 1
    }],
    activeModule: "crm",
    hideLabels: false
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "With Badges (Icon Only)",
  args: {
    modules: [{
      name: "mydesk",
      label: "Desk",
      icon: Shell,
      count: 12
    }, {
      name: "project",
      label: "Project",
      icon: FolderKanban,
      count: 3
    }, {
      name: "crm",
      label: "CRM",
      icon: GitMerge,
      count: 120
    }, {
      name: "accounting",
      label: "Account",
      icon: Banknote
    }, {
      name: "calendar",
      label: "Calendar",
      icon: Calendar,
      count: 1
    }],
    activeModule: "crm",
    hideLabels: true
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    modules: sampleModules,
    activeModule: "crm",
    backgroundColor: "#020617",
    borderRadius: "20px",
    hideLabels: false
  }
}`,...r.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    modules: [],
    hideLabels: false
  }
}`,...c.parameters?.docs?.source}}};const L=["Default","HideLabels","ProjectActive","WithBadges","WithBadgesCollapsed","CustomStyled","Empty"];export{r as CustomStyled,e as Default,c as Empty,a as HideLabels,o as ProjectActive,n as WithBadges,t as WithBadgesCollapsed,L as __namedExportsOrder,S as default};
