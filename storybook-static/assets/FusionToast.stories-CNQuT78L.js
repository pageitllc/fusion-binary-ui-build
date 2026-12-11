import{s as h,r as y,x as k,v as m,f as v,j as w,z as T,T as b,p as l,b as S,q as x,d as p,y as D,t as F,i as _,a2 as C}from"./iframe-CVabYZiE.js";import{I as d}from"./info-CCE8LOLy.js";import{C as B}from"./circle-x-BtYhLLmB.js";import{C as I}from"./circle-check-C6SHcwxt.js";import{_ as E}from"./_plugin-vue_export-helper-DlAUqK2U.js";import"./preload-helper-Ct5FWWRu.js";import"./createLucideIcon-D2oPzTSn.js";const N={class:"fu-toast__content"},U={class:"fu-toast__message"},f=h({__name:"FusionToast",props:{message:{},type:{default:"info"},duration:{default:3500}},setup(e){const a=e,s=y(!1),t={success:I,error:B,info:d,dark:d};k(()=>{s.value=!0,setTimeout(()=>s.value=!1,a.duration)});function o(){s.value=!1}return(O,V)=>(l(),m(b,{to:"body"},[v(T,{name:"fu-toast-fade"},{default:w(()=>[s.value?(l(),S("div",{key:0,class:x(["fu-toast",[`fu-toast--${e.type}`]]),role:"alert"},[p("div",N,[(l(),m(D(t[e.type]),{class:"fu-toast__icon"})),p("span",U,F(e.message),1),p("button",{class:"fu-toast__close",onClick:o},"×")])],2)):_("",!0)]),_:1})]))}}),g=E(f,[["__scopeId","data-v-0d4428b6"]]);f.__docgenInfo={exportName:"default",displayName:"FusionToast",description:"",tags:{},props:[{name:"message",required:!0,type:{name:"string"}},{name:"type",required:!1,type:{name:"ToastType"},defaultValue:{func:!1,value:'"info"'}},{name:"duration",required:!1,type:{name:"number"},defaultValue:{func:!1,value:"3500"}}],sourceFiles:["/Users/xavier/Documents/Websites/Skkido/Fusion-binary-ui/src/components/notifications/FusionToast.vue"]};function q(){return({message:e,type:a="info",duration:s=3500})=>{const t=document.createElement("div");document.body.appendChild(t);const o=C(g,{message:e,type:a,duration:s});o.mount(t),setTimeout(()=>{o.unmount(),document.body.removeChild(t)},s+500)}}const R={title:"Fusion/Feedback/FusionToast",component:g,tags:["autodocs"],parameters:{docs:{description:{component:`


The **FusionToast** component provides lightweight notifications for user feedback such as success, error, or information messages.

It is **teleported to the body** and automatically disappears after a configurable duration.

---

## Features
- Teleports to \`<body>\`
- Auto-dismiss after a set duration
- Supports types: \`success\`, \`error\`, \`info\`, \`dark\`
- Optional close button
- Fully typed in TypeScript
- Works both as a component and through the \`useToast()\` composable

---

## Basic Usage

### Inline Component
\`\`\`vue
<template>
  <FusionToast message="This is an inline toast" type="success" />
</template>
\`\`\`

### Programmatic Usage
\`\`\`vue
<script setup lang="ts">
import { useToast } from "fusion-binary-ui";

const toast = useToast();

function handleClick() {
  toast({ message: "Note created successfully!", type: "success" });
}
<\/script>

<template>
  <FusionButton text="Show Toast" variant="solid" @click="handleClick" />
</template>
\`\`\`

---

### Available Types
| Type | Description | Color |
|------|--------------|--------|
| \`success\` | Operation succeeded | Green |
| \`error\` | Error or failure | Red |
| \`info\` | Informational message | Blue |
| \`dark\` | Neutral or general | Black/Gray |
        `}}},argTypes:{message:{control:"text",description:"The message displayed inside the toast."},type:{control:"select",options:["success","error","info","dark"],description:"The visual variant of the toast."},duration:{control:"number",description:"Time in milliseconds before the toast disappears."}}},r={args:{message:"This is a default info toast",type:"info"}},n={args:{message:"Data saved successfully!",type:"success"}},c={args:{message:"Something went wrong.",type:"error"}},i={args:{message:"Dark mode active",type:"dark"}},u={render:()=>({setup(){const e=q();return{showSuccess:()=>e({message:"Operation completed successfully.",type:"success"}),showError:()=>e({message:"Unable to process request.",type:"error"}),showInfo:()=>e({message:"New updates available.",type:"info"}),showDark:()=>e({message:"Dark theme notification.",type:"dark"})}},template:`
      <div class="flex flex-col gap-2">
        <FusionButton variant="solid" text="Show Success Toast" @click="showSuccess" />
        <FusionButton variant="outline" text="Show Error Toast" @click="showError" />
        <FusionButton variant="subtle" text="Show Info Toast" @click="showInfo" />
        <FusionButton variant="black" text="Show Dark Toast" @click="showDark" />
      </div>
    `})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    message: "This is a default info toast",
    type: "info"
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    message: "Data saved successfully!",
    type: "success"
  }
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    message: "Something went wrong.",
    type: "error"
  }
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    message: "Dark mode active",
    type: "dark"
  }
}`,...i.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup() {
      const toast = useToast();
      const showSuccess = () => toast({
        message: "Operation completed successfully.",
        type: "success"
      });
      const showError = () => toast({
        message: "Unable to process request.",
        type: "error"
      });
      const showInfo = () => toast({
        message: "New updates available.",
        type: "info"
      });
      const showDark = () => toast({
        message: "Dark theme notification.",
        type: "dark"
      });
      return {
        showSuccess,
        showError,
        showInfo,
        showDark
      };
    },
    template: \`
      <div class="flex flex-col gap-2">
        <FusionButton variant="solid" text="Show Success Toast" @click="showSuccess" />
        <FusionButton variant="outline" text="Show Error Toast" @click="showError" />
        <FusionButton variant="subtle" text="Show Info Toast" @click="showInfo" />
        <FusionButton variant="black" text="Show Dark Toast" @click="showDark" />
      </div>
    \`
  })
}`,...u.parameters?.docs?.source}}};const X=["Default","Success","Error","Dark","ProgrammaticUsage"];export{i as Dark,r as Default,c as Error,u as ProgrammaticUsage,n as Success,X as __namedExportsOrder,R as default};
