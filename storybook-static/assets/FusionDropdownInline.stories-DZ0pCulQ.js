import{H as l}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const a=[{label:"Not Started",color:"#999999"},{label:"Planning",color:"#d97706"},{label:"In Progress",color:"#16a34a"},{label:"In Review",color:"#dc2626"},{label:"Completed",color:"#2563eb"}],d={title:"Fusion/Menus/FusionDropdownInline",component:l,tags:["autodocs"],argTypes:{modelValue:{control:"object",description:"Currently selected option object `{ label, color }`."},options:{control:"object",description:"Array of selectable options. Each option requires a `label` and a `color`."},placeholder:{control:"text",description:"Optional placeholder shown when no option is selected."},disabled:{control:"boolean",description:"When `true`, the dropdown is non-interactive and visually dimmed."},readonly:{control:"boolean",description:"When `true`, the current value is displayed but the dropdown cannot be opened. Unlike `disabled`, the field appearance remains normal."}},parameters:{actions:{handles:["update:modelValue"]},docs:{description:{component:`
The **FusionDropdownInline** component provides an inline-editable dropdown input.  
It looks like a plain text field until focused, then opens a dropdown for quick selection.  
When an option is selected, it closes automatically and displays the chosen label with its color indicator.

Use this for inline editing inside tables, contact lists, or project dashboards.

---

### Key Features
- Inline appearance — no button or chevron
- Color indicator shown next to the label
- Closes automatically when selection is made
- Teleported dropdown ensures correct layering (above modals or tables)
- Supports \`disabled\` state — visually dimmed and fully non-interactive
- Supports \`readonly\` state — displays current value only, no interaction, no dimming

---

### \`disabled\` vs \`readonly\`

| | \`disabled\` | \`readonly\` |
|---|---|---|
| Shows current value | ✅ | ✅ |
| Can open menu | ❌ | ❌ |
| Visually dimmed | ✅ | ❌ |
| \`pointer-events: none\` | ✅ | ❌ |
| Cursor | \`not-allowed\` | \`default\` |

Use \`disabled\` when the field is unavailable. Use \`readonly\` when the value should be visible but not editable.

---

### Example Usage
\`\`\`vue
<script setup lang="ts">
import { ref } from "vue";
import FusionDropdownInline from "@/components/dropdown-inline/FusionDropdownInline.vue";

const statusOptions = [
  { label: "Not Started", color: "#999999" },
  { label: "Planning", color: "#d97706" },
  { label: "In Progress", color: "#16a34a" },
  { label: "In Review", color: "#dc2626" },
  { label: "Completed", color: "#2563eb" },
];

const selectedStatus = ref(statusOptions[2]);
<\/script>

<template>
  <!-- Default -->
  <FusionDropdownInline
    v-model="selectedStatus"
    :options="statusOptions"
    placeholder="Select status"
  />

  <!-- Disabled -->
  <FusionDropdownInline
    v-model="selectedStatus"
    :options="statusOptions"
    placeholder="Select status"
    disabled
  />

  <!-- Readonly -->
  <FusionDropdownInline
    v-model="selectedStatus"
    :options="statusOptions"
    placeholder="Select status"
    readonly
  />
</template>
\`\`\`
        `}}}},e={args:{modelValue:{label:"In Progress",color:"#16a34a"},options:a,placeholder:"Select status"}},o={args:{modelValue:{label:"In Progress",color:"#16a34a"},options:a,placeholder:"Select status",disabled:!0}},t={args:{modelValue:null,options:a,placeholder:"Select status",disabled:!0}},s={args:{modelValue:{label:"In Review",color:"#dc2626"},options:a,placeholder:"Select status",readonly:!0}},n={args:{modelValue:null,options:a,placeholder:"Select status",readonly:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: {
      label: "In Progress",
      color: "#16a34a"
    },
    options: statusOptions,
    placeholder: "Select status"
  }
}`,...e.parameters?.docs?.source},description:{story:"Default example showing inline dropdown behavior",...e.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: {
      label: "In Progress",
      color: "#16a34a"
    },
    options: statusOptions,
    placeholder: "Select status",
    disabled: true
  }
}`,...o.parameters?.docs?.source},description:{story:`Disabled state — the dropdown is fully non-interactive and visually dimmed.
Use when the field should be read-only in context (e.g. insufficient permissions).`,...o.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: null,
    options: statusOptions,
    placeholder: "Select status",
    disabled: true
  }
}`,...t.parameters?.docs?.source},description:{story:"Disabled with no selection — shows how the placeholder renders in a disabled state.",...t.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: {
      label: "In Review",
      color: "#dc2626"
    },
    options: statusOptions,
    placeholder: "Select status",
    readonly: true
  }
}`,...s.parameters?.docs?.source},description:{story:`Readonly state — the current value is displayed normally but the dropdown cannot be opened.
Use when the field is intentionally non-editable but should still look active
(e.g. view-only mode, locked rows, or insufficient permissions without visual penalty).`,...s.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: null,
    options: statusOptions,
    placeholder: "Select status",
    readonly: true
  }
}`,...n.parameters?.docs?.source},description:{story:"Readonly with no selection — shows how the placeholder renders in a readonly state.",...n.parameters?.docs?.description}}};const c=["Default","Disabled","DisabledEmpty","Readonly","ReadonlyEmpty"];export{e as Default,o as Disabled,t as DisabledEmpty,s as Readonly,n as ReadonlyEmpty,c as __namedExportsOrder,d as default};
