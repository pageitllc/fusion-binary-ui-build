import{ar as o,r as t}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const l={title:"Fusion/Forms/Text/FusionPasswordInput",component:o,tags:["autodocs"],parameters:{docs:{description:{component:`
**FusionPasswordInput** is a controlled password field with toggle visibility.  

- Use \`v-model\` to bind the password value.  
- The field hides input by default and can toggle visibility with an eye/eye-off icon.  
- Props:  
  - \`label\` → optional field label  
  - \`placeholder\` → placeholder text  
  - \`size\` → "sm" | "md" | "lg"  
  - \`error\` → error message  
  - \`required\` → mark input as required  

Example:

\`\`\`vue
<script setup>
import { ref } from "vue";
import FusionPasswordInput from "@/components/FusionPasswordInput.vue";

const password = ref("");
<\/script>

<template>
  <FusionPasswordInput
    v-model="password"
    label="Password"
    placeholder="Enter your password"
    size="md"
    required
  />
</template>
\`\`\`
        `}}}},r={render:a=>({components:{FusionPasswordInput:o},setup(){const n=t("");return{args:a,password:n}},template:`
      <FusionPasswordInput 
        v-bind="args" 
        v-model="password" 
        label="Password" 
        placeholder="Enter password" 
      />
      <p style="margin-top: 1rem; font-size: 14px;">
        Current value: <strong>{{ password }}</strong>
      </p>
    `})},s={args:{label:"Password",placeholder:"Enter your password",error:"Password is required"}},e={args:{label:"Password",placeholder:"Enter password",size:"sm"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FusionPasswordInput
    },
    setup() {
      const password = ref("");
      return {
        args,
        password
      };
    },
    template: \`
      <FusionPasswordInput 
        v-bind="args" 
        v-model="password" 
        label="Password" 
        placeholder="Enter password" 
      />
      <p style="margin-top: 1rem; font-size: 14px;">
        Current value: <strong>{{ password }}</strong>
      </p>
    \`
  })
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Password",
    placeholder: "Enter your password",
    error: "Password is required"
  }
}`,...s.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Password",
    placeholder: "Enter password",
    size: "sm"
  }
}`,...e.parameters?.docs?.source}}};const i=["Default","WithError","SmallPasswordField"];export{r as Default,e as SmallPasswordField,s as WithError,i as __namedExportsOrder,l as default};
