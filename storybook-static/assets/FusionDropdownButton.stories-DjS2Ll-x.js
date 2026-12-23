import{c as r,bc as a,E as p,bd as d}from"./iframe-CyvmX4AN.js";import{U as u}from"./user-Bv8TQC3b.js";import{S as l}from"./settings-C8HSH5QU.js";import{L as g}from"./log-out-BQEzN2NO.js";import"./preload-helper-Ct5FWWRu.js";/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b={name:"chevrons-up-down",size:24,node:[["path",{d:"m7 15 5 5 5-5",key:"1hf1tw"}],["path",{d:"m7 9 5-5 5 5",key:"sgt6xg"}]]},m=r(b);/*!
  * vue-router v4.5.1
  * (c) 2025 Eduardo San Martin Morote
  * @license MIT
  */var c;(function(o){o.pop="pop",o.push="push"})(c||(c={}));var i;(function(o){o.back="back",o.forward="forward",o.unknown=""})(i||(i={}));var s;(function(o){o[o.aborted=4]="aborted",o[o.cancelled=8]="cancelled",o[o.duplicated=16]="duplicated"})(s||(s={}));const h=Symbol("");function k(){return a(h)}const f=k(),S={title:"Fusion/Buttons/FusionDropdownButton",component:d,tags:["autodocs"],parameters:{docs:{description:{component:`

The **FusionDropdownButton** component provides a combined button and dropdown action list.  
It’s perfect for quick actions, contextual menus, or toolbar utilities.

---

##  Features
- Supports **Lucide icons**
- Custom alignment: \`left\`, \`center\`, or \`right\`
- Each item can execute a **custom \`onClick()\` handler**
- Works with **Vue Router navigation** or **external links**

---

## Example Usage

\`\`\`vue
<template>
  <FusionDropdownButton
    buttonText="More Actions"
    :buttonIcon="MoreVertical"
    align="right"
    :actions="actions"
  />
</template>

<script setup>
import { MoreVertical } from "@lucide/vue";

const actions = [
  { label: "Edit", onClick: () => console.log("Edit clicked!") },
  { label: "Duplicate", onClick: () => console.log("Duplicate clicked!") },
  { label: "Delete", onClick: () => console.log("Deleted!") },
];
<\/script>
\`\`\`

The dropdown can also contain **icons** or trigger **router navigation**.
        `}}},argTypes:{buttonText:{control:"text",description:"Label of the main button"},buttonIcon:{control:"object",description:"Optional Lucide icon for the button"},actions:{control:"object",description:"Array of dropdown actions, each `{ label, icon?, onClick? }`. If `onClick` is provided → executes the function when clicked."},align:{control:"select",options:["left","center","right"],description:"Alignment of the dropdown relative to the button"}}},n={args:{buttonText:"Appointment",buttonIcon:p,align:"left",actions:[{label:"Interested Applicants",onClick:()=>window.open("https://pageit.io","_blank")},{label:"Duplicate Property Details",onClick:()=>f.push("/applicants")},{label:"Send Reminder",onClick:()=>console.log("Reminder sent!")},{label:"Archive",onClick:()=>console.log("Archived!")}]}},e={args:{buttonText:"Settings",buttonIcon:l,align:"center",actions:[{label:"Profile",icon:u,onClick:()=>console.log("Profile opened!")},{label:"Settings",icon:l,onClick:()=>console.log("Settings opened!")},{label:"Logout",icon:g,onClick:()=>console.log("Logged out!")}]}},t={args:{buttonText:"Options",align:"right",buttonIcon:m,actions:[{label:"Dashboard",onClick:()=>console.log("Dashboard opened!")},{label:"Reports",onClick:()=>console.log("Reports opened!")},{label:"Analytics",onClick:()=>console.log("Analytics opened!")}]}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    buttonText: "Appointment",
    buttonIcon: MoreVertical,
    align: "left",
    actions: [{
      label: "Interested Applicants",
      onClick: () => window.open("https://pageit.io", "_blank")
    }, {
      label: "Duplicate Property Details",
      onClick: () => router.push("/applicants")
    }, {
      label: "Send Reminder",
      onClick: () => console.log("Reminder sent!")
    }, {
      label: "Archive",
      onClick: () => console.log("Archived!")
    }]
  }
}`,...n.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    buttonText: "Settings",
    buttonIcon: Settings,
    align: "center",
    actions: [{
      label: "Profile",
      icon: User,
      onClick: () => console.log("Profile opened!")
    }, {
      label: "Settings",
      icon: Settings,
      onClick: () => console.log("Settings opened!")
    }, {
      label: "Logout",
      icon: LogOut,
      onClick: () => console.log("Logged out!")
    }]
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    buttonText: "Options",
    align: "right",
    buttonIcon: ChevronsUpDown,
    actions: [{
      label: "Dashboard",
      onClick: () => console.log("Dashboard opened!")
    }, {
      label: "Reports",
      onClick: () => console.log("Reports opened!")
    }, {
      label: "Analytics",
      onClick: () => console.log("Analytics opened!")
    }]
  }
}`,...t.parameters?.docs?.source}}};const I=["LeftAligned","CenterAligned","RightAligned"];export{e as CenterAligned,n as LeftAligned,t as RightAligned,I as __namedExportsOrder,S as default};
