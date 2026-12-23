import{t as d,r as e}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const c={title:"Fusion/Forms/Text/FusionCodeInput",component:d,tags:["autodocs"],parameters:{docs:{description:{component:`
**FusionCodeInput** is a multi-field numeric input designed for verification codes and OTP workflows.  
It emits the full code string using \`v-model\` and handles focus transitions automatically.

### Key Features
- Fully controlled using \`v-model\`.
- Numeric-only input with one digit per box.
- Auto-focus progression and backspace navigation.
- Supports size and variant styling from the Fusion design system.
- Displays validation and error states.

---

### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| \`modelValue\` | string | "" | Bound v-model value |
| \`length\` | number | 6 | Number of input boxes |
| \`label\` | string | "" | Optional field label |
| \`size\` | "sm" | "md" | "lg" | "md" | Input sizing |
| \`variant\` | "outline" | "subtle" | "plain" | "outline" | Visual style |
| \`error\` | string | null | Validation message |
| \`disabled\` | boolean | false | Disables entire component |
| \`required\` | boolean | false | Adds required indicator |

---

### Example Usage

\`\`\`vue
<script setup>
import { ref } from "vue";
import FusionCodeInput from "@/components/FusionCodeInput.vue";

const code = ref("");
<\/script>

<template>
  <FusionCodeInput 
    v-model="code"
    label="Verification Code"
    :length="6"
    size="md"
    variant="outline"
    required
  />

  <p class="text-sm mt-2">Entered: {{ code }}</p>
</template>
\`\`\`

This example shows how the entered digits form a single string as the user types.
        `}}}},t={render:n=>({components:{FusionCodeInput:d},setup(){const o=e("");return{args:n,code:o}},template:`
      <FusionCodeInput 
        v-bind="args" 
        v-model="code" 
      />

      <p style="margin-top: 1rem; font-size: 14px; color: #555;">
        Current value: <strong>{{ code }}</strong>
      </p>
    `}),args:{label:"Verification Code",length:6,size:"md",variant:"outline"}},s={args:{label:"Verification Code",error:"Invalid or expired code",length:6,size:"md",variant:"outline"}},r={args:{label:"4-Digit Code",length:4,size:"md",variant:"outline"}},i={args:{label:"Verification Code",length:6,disabled:!0,size:"md",variant:"outline"}},a={render:()=>({components:{FusionCodeInput:d},setup(){const n=e(""),o=e(""),u=e("");return{small:n,medium:o,large:u}},template:`
      <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 400px;">
        <FusionCodeInput v-model="small" label="Small" size="sm" />
        <FusionCodeInput v-model="medium" label="Medium (Default)" size="md" />
        <FusionCodeInput v-model="large" label="Large" size="lg" />
      </div>
    `})},l={render:()=>({components:{FusionCodeInput:d},setup(){const n=e(""),o=e(""),u=e("");return{outline:n,subtle:o,plain:u}},template:`
      <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 400px;">
        <FusionCodeInput v-model="outline" label="Outline" variant="outline" />
        <FusionCodeInput v-model="subtle" label="Subtle" variant="subtle" />
        <FusionCodeInput v-model="plain" label="Plain" variant="plain" />
      </div>
    `})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FusionCodeInput
    },
    setup() {
      const code = ref("");
      return {
        args,
        code
      };
    },
    template: \`
      <FusionCodeInput 
        v-bind="args" 
        v-model="code" 
      />

      <p style="margin-top: 1rem; font-size: 14px; color: #555;">
        Current value: <strong>{{ code }}</strong>
      </p>
    \`
  }),
  args: {
    label: "Verification Code",
    length: 6,
    size: "md",
    variant: "outline"
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Verification Code",
    error: "Invalid or expired code",
    length: 6,
    size: "md",
    variant: "outline"
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    label: "4-Digit Code",
    length: 4,
    size: "md",
    variant: "outline"
  }
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Verification Code",
    length: 6,
    disabled: true,
    size: "md",
    variant: "outline"
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionCodeInput
    },
    setup() {
      const small = ref("");
      const medium = ref("");
      const large = ref("");
      return {
        small,
        medium,
        large
      };
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 400px;">
        <FusionCodeInput v-model="small" label="Small" size="sm" />
        <FusionCodeInput v-model="medium" label="Medium (Default)" size="md" />
        <FusionCodeInput v-model="large" label="Large" size="lg" />
      </div>
    \`
  })
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionCodeInput
    },
    setup() {
      const outline = ref("");
      const subtle = ref("");
      const plain = ref("");
      return {
        outline,
        subtle,
        plain
      };
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 400px;">
        <FusionCodeInput v-model="outline" label="Outline" variant="outline" />
        <FusionCodeInput v-model="subtle" label="Subtle" variant="subtle" />
        <FusionCodeInput v-model="plain" label="Plain" variant="plain" />
      </div>
    \`
  })
}`,...l.parameters?.docs?.source}}};const g=["Default","WithError","FourDigitCode","Disabled","Sizes","Variants"];export{t as Default,i as Disabled,r as FourDigitCode,a as Sizes,l as Variants,s as WithError,g as __namedExportsOrder,c as default};
