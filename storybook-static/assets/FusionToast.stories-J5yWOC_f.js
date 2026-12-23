import{am as n,an as c}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const g={title:"Fusion/Feedback/FusionToast",component:n,tags:["autodocs"],parameters:{docs:{description:{component:`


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
        `}}},argTypes:{message:{control:"text",description:"The message displayed inside the toast."},type:{control:"select",options:["success","error","info","dark"],description:"The visual variant of the toast."},duration:{control:"number",description:"Time in milliseconds before the toast disappears."}}},e={args:{message:"This is a default info toast",type:"info"}},o={args:{message:"Data saved successfully!",type:"success"}},t={args:{message:"Something went wrong.",type:"error"}},a={args:{message:"Dark mode active",type:"dark"}},r={render:()=>({setup(){const s=c();return{showSuccess:()=>s({message:"Operation completed successfully.",type:"success"}),showError:()=>s({message:"Unable to process request.",type:"error"}),showInfo:()=>s({message:"New updates available.",type:"info"}),showDark:()=>s({message:"Dark theme notification.",type:"dark"})}},template:`
      <div class="flex flex-col gap-2">
        <FusionButton variant="solid" text="Show Success Toast" @click="showSuccess" />
        <FusionButton variant="outline" text="Show Error Toast" @click="showError" />
        <FusionButton variant="subtle" text="Show Info Toast" @click="showInfo" />
        <FusionButton variant="black" text="Show Dark Toast" @click="showDark" />
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    message: "This is a default info toast",
    type: "info"
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    message: "Data saved successfully!",
    type: "success"
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    message: "Something went wrong.",
    type: "error"
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    message: "Dark mode active",
    type: "dark"
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};const h=["Default","Success","Error","Dark","ProgrammaticUsage"];export{a as Dark,e as Default,t as Error,r as ProgrammaticUsage,o as Success,h as __namedExportsOrder,g as default};
