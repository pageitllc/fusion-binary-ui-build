import{ay as t,r as s}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const u={title:"Fusion/Forms/Selection/FusionRangeControl",component:t,tags:["autodocs"],parameters:{actions:{handles:["update:modelValue","change"]},docs:{description:{component:`


A reusable, two-way range slider with label, value display, and unit suffix.  
Use it for things like **opacity**, **corner radius**, or **size** settings.

---

#### Example
\`\`\`vue
<template>
  <FusionRangeControl
    v-model="radius"
    label="Corner Radius"
    min="0"
    max="999"
    step="1"
    unit="px"
  />
  <p>Current radius: {{ radius }}px</p>
</template>

<script setup lang="ts">
import { ref } from "vue";
import FusionRangeControl from "@/components/fusion/FusionRangeControl.vue";

const radius = ref(24);
<\/script>

\`\`\`
        `}}},argTypes:{label:{control:"text"},min:{control:"number"},max:{control:"number"},step:{control:"number"},unit:{control:"text"}}},r={args:{label:"Opacity",min:0,max:100,step:1,unit:"%"},render:n=>({components:{FusionRangeControl:t},setup(){const e=s(65);return{args:n,value:e}},template:'<FusionRangeControl v-bind="args" v-model="value" />'})},a={args:{label:"Corner Radius",min:0,max:999,step:1,unit:"px"},render:n=>({components:{FusionRangeControl:t},setup(){const e=s(24);return{args:n,value:e}},template:'<FusionRangeControl v-bind="args" v-model="value" />'})},o={args:{label:"Grid Size",min:0,max:200,step:10,unit:"px"},render:n=>({components:{FusionRangeControl:t},setup(){const e=s(40);return{args:n,value:e}},template:'<FusionRangeControl v-bind="args" v-model="value" />'})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Opacity",
    min: 0,
    max: 100,
    step: 1,
    unit: "%"
  },
  render: args => ({
    components: {
      FusionRangeControl
    },
    setup() {
      const value = ref(65);
      return {
        args,
        value
      };
    },
    template: \`<FusionRangeControl v-bind="args" v-model="value" />\`
  })
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Corner Radius",
    min: 0,
    max: 999,
    step: 1,
    unit: "px"
  },
  render: args => ({
    components: {
      FusionRangeControl
    },
    setup() {
      const value = ref(24);
      return {
        args,
        value
      };
    },
    template: \`<FusionRangeControl v-bind="args" v-model="value" />\`
  })
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Grid Size",
    min: 0,
    max: 200,
    step: 10,
    unit: "px"
  },
  render: args => ({
    components: {
      FusionRangeControl
    },
    setup() {
      const value = ref(40);
      return {
        args,
        value
      };
    },
    template: \`<FusionRangeControl v-bind="args" v-model="value" />\`
  })
}`,...o.parameters?.docs?.source}}};const p=["Default","PixelRange","GridSize"];export{r as Default,o as GridSize,a as PixelRange,p as __namedExportsOrder,u as default};
