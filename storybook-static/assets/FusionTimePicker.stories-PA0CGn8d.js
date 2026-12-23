import{z as n,r as a}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const c={title:"Fusion/Forms/Date and Time/FusionTimePicker",component:n,tags:["autodocs"],argTypes:{displayFormat:{control:{type:"select"},options:["12","24"],description:"Controls how the time is displayed in the input. The model value (v-model) is always emitted as 24h HH:mm regardless of this setting.",table:{category:"Props",defaultValue:{summary:"12"},type:{summary:'"12" | "24"'}}},interval:{control:{type:"number"},description:"Time interval in minutes for the dropdown slot options.",table:{category:"Props",defaultValue:{summary:30},type:{summary:"number"}}},formWrapperWidth:{control:{type:"text"},description:"Width of the input wrapper (e.g. '200px').",table:{category:"Props",defaultValue:{summary:"undefined"},type:{summary:"string | undefined"}}},size:{control:{type:"select"},options:["sm","md","lg"],description:"Size of the input.",table:{category:"Props",defaultValue:{summary:"md"},type:{summary:'"sm" | "md" | "lg"'}}},error:{control:{type:"text"},description:"Error message shown beneath the input.",table:{category:"Props",defaultValue:{summary:"null"},type:{summary:"string | null"}}},label:{control:{type:"text"},description:"Label rendered above the input.",table:{category:"Props",defaultValue:{summary:"undefined"},type:{summary:"string"}}},required:{control:{type:"boolean"},description:"Marks the field as required.",table:{category:"Props",defaultValue:{summary:!1},type:{summary:"boolean"}}},disabled:{control:{type:"boolean"},description:"Disables the input and dropdown.",table:{category:"Props",defaultValue:{summary:!1},type:{summary:"boolean"}}},onUpdateModelValue:{action:"update:modelValue",description:"Emitted whenever the committed time changes. Always a 24h HH:mm string.",table:{category:"Events",type:{summary:"(value: string) => void"}}},onChange:{action:"change",description:"Emitted alongside update:modelValue. Always a 24h HH:mm string.",table:{category:"Events",type:{summary:"(value: string) => void"}}}},parameters:{docs:{description:{component:`
A time picker supporting manual keyboard input or dropdown slot selection.

---

### Model value contract

The \`v-model\` value is **always a 24h \`HH:mm\` string** (e.g. \`"14:30"\`), regardless of the \`displayFormat\` prop.
This makes the value safe to use directly in APIs, \`<input type="time">\`, or date libraries without any conversion on the consuming side.

---

### Display format

The \`displayFormat\` prop controls only what the user sees inside the input:

| \`displayFormat\` | Input shows | Model emits |
|---|---|---|
| \`"12"\` (default) | \`05:00 pm\` | \`"17:00"\` |
| \`"24"\` | \`17:00\` | \`"17:00"\` |

Switching format at runtime re-renders the displayed value automatically without changing the emitted value.

---

### Input validation

- Only valid characters are accepted while typing (digits, colon, and \`am\`/\`pm\` where applicable).
- Hours and minutes are clamped in real time — it is not possible to type \`26:99\` or \`10:20pppppp\`.
- A colon is auto-inserted after two hour digits.
- On blur or Enter, the typed value is parsed and committed. If the input cannot be parsed it reverts to the last valid value.

---

### Example usage

\`\`\`vue
<script setup>
import { ref } from "vue";
import FusionTimePicker from "@/components/FusionTimePicker.vue";

const time = ref("17:00");
<\/script>

<template>
  <!-- 12h display, model always returns "HH:mm" -->
  <FusionTimePicker v-model="time" display-format="12" label="Start time" />

  <!-- 24h display -->
  <FusionTimePicker v-model="time" display-format="24" label="Start time (24h)" />

  <!-- 15-minute slots -->
  <FusionTimePicker v-model="time" :interval="15" label="Meeting time" />
</template>
\`\`\`
        `}}}},s={name:"Default (12h display)",render:e=>({components:{FusionTimePicker:n},setup(){const r=a("");return{args:e,model:r}},template:`
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <FusionTimePicker v-bind="args" v-model="model" />
        <span style="font-size: 12px; color: #888;">model value: {{ model || '(empty)' }}</span>
      </div>
    `}),args:{displayFormat:"12",interval:30,size:"sm",label:"Time",formWrapperWidth:void 0,error:null,required:!1,disabled:!1}},t={name:"24h Display Format",render:e=>({components:{FusionTimePicker:n},setup(){const r=a("17:00");return{args:e,model:r}},template:`
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <FusionTimePicker v-bind="args" v-model="model" />
        <span style="font-size: 12px; color: #888;">model value: {{ model }}</span>
      </div>
    `}),args:{displayFormat:"24",interval:30,size:"sm",label:"Start time",formWrapperWidth:"180px",error:null,required:!1,disabled:!1},parameters:{docs:{description:{story:'The model is pre-seeded with `"17:00"`. With `displayFormat="24"` the input shows `17:00`. Focus the field and blur it — it stays as `17:00` with no reformatting side-effects.'}}}},o={name:"12h Display Format (pre-seeded)",render:e=>({components:{FusionTimePicker:n},setup(){const r=a("17:00");return{args:e,model:r}},template:`
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <FusionTimePicker v-bind="args" v-model="model" />
        <span style="font-size: 12px; color: #888;">model value: {{ model }}</span>
      </div>
    `}),args:{displayFormat:"12",interval:30,size:"sm",label:"Start time",formWrapperWidth:"180px",error:null,required:!1,disabled:!1},parameters:{docs:{description:{story:'Model is pre-seeded with `"17:00"`. With `displayFormat="12"` the input displays `05:00 pm`. The model value remains `"17:00"` throughout — no conversion needed by the parent.'}}}},i={name:"15-Minute Interval",render:e=>({components:{FusionTimePicker:n},setup(){const r=a("09:00");return{args:e,model:r}},template:`
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <FusionTimePicker v-bind="args" v-model="model" />
        <span style="font-size: 12px; color: #888;">model value: {{ model }}</span>
      </div>
    `}),args:{displayFormat:"12",interval:15,size:"sm",label:"Meeting time",formWrapperWidth:"200px",error:null,required:!1,disabled:!1},parameters:{docs:{description:{story:"Dropdown slots are generated every 15 minutes instead of the default 30."}}}},l={name:"Error State",render:e=>({components:{FusionTimePicker:n},setup(){const r=a("");return{args:e,model:r}},template:'<FusionTimePicker v-bind="args" v-model="model" />'}),args:{displayFormat:"12",interval:30,size:"sm",label:"End time",formWrapperWidth:"200px",error:"Please select a valid time",required:!0,disabled:!1}},d={name:"Disabled",render:e=>({components:{FusionTimePicker:n},setup(){const r=a("10:30");return{args:e,model:r}},template:'<FusionTimePicker v-bind="args" v-model="model" />'}),args:{displayFormat:"12",interval:30,size:"sm",label:"Time (disabled)",formWrapperWidth:"200px",error:null,required:!1,disabled:!0}},m={name:"Format Comparison (same model)",render:e=>({components:{FusionTimePicker:n},setup(){const r=a("14:30");return{args:e,model:r}},template:`
      <div style="display: flex; gap: 24px; align-items: flex-end; flex-wrap: wrap;">
        <div>
          <FusionTimePicker v-bind="args" display-format="12" label="12h display" v-model="model" />
        </div>
        <div>
          <FusionTimePicker v-bind="args" display-format="24" label="24h display" v-model="model" />
        </div>
        <span style="font-size: 12px; color: #888; align-self: center;">
          shared model value: {{ model }}
        </span>
      </div>
    `}),args:{interval:30,size:"sm",formWrapperWidth:"180px",error:null,required:!1,disabled:!1},parameters:{docs:{description:{story:"Both pickers share the same `ref`. Selecting a slot in either one updates the shared model and the other picker's display re-syncs automatically. The emitted value is always `HH:mm`."}}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Default (12h display)",
  render: args => ({
    components: {
      FusionTimePicker
    },
    setup() {
      const model = ref("");
      return {
        args,
        model
      };
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <FusionTimePicker v-bind="args" v-model="model" />
        <span style="font-size: 12px; color: #888;">model value: {{ model || '(empty)' }}</span>
      </div>
    \`
  }),
  args: {
    displayFormat: "12",
    interval: 30,
    size: "sm",
    label: "Time",
    formWrapperWidth: undefined,
    error: null,
    required: false,
    disabled: false
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "24h Display Format",
  render: args => ({
    components: {
      FusionTimePicker
    },
    setup() {
      const model = ref("17:00");
      return {
        args,
        model
      };
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <FusionTimePicker v-bind="args" v-model="model" />
        <span style="font-size: 12px; color: #888;">model value: {{ model }}</span>
      </div>
    \`
  }),
  args: {
    displayFormat: "24",
    interval: 30,
    size: "sm",
    label: "Start time",
    formWrapperWidth: "180px",
    error: null,
    required: false,
    disabled: false
  },
  parameters: {
    docs: {
      description: {
        story: "The model is pre-seeded with \`\\"17:00\\"\`. With \`displayFormat=\\"24\\"\` the input shows \`17:00\`. Focus the field and blur it — it stays as \`17:00\` with no reformatting side-effects."
      }
    }
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "12h Display Format (pre-seeded)",
  render: args => ({
    components: {
      FusionTimePicker
    },
    setup() {
      const model = ref("17:00");
      return {
        args,
        model
      };
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <FusionTimePicker v-bind="args" v-model="model" />
        <span style="font-size: 12px; color: #888;">model value: {{ model }}</span>
      </div>
    \`
  }),
  args: {
    displayFormat: "12",
    interval: 30,
    size: "sm",
    label: "Start time",
    formWrapperWidth: "180px",
    error: null,
    required: false,
    disabled: false
  },
  parameters: {
    docs: {
      description: {
        story: "Model is pre-seeded with \`\\"17:00\\"\`. With \`displayFormat=\\"12\\"\` the input displays \`05:00 pm\`. The model value remains \`\\"17:00\\"\` throughout — no conversion needed by the parent."
      }
    }
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "15-Minute Interval",
  render: args => ({
    components: {
      FusionTimePicker
    },
    setup() {
      const model = ref("09:00");
      return {
        args,
        model
      };
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <FusionTimePicker v-bind="args" v-model="model" />
        <span style="font-size: 12px; color: #888;">model value: {{ model }}</span>
      </div>
    \`
  }),
  args: {
    displayFormat: "12",
    interval: 15,
    size: "sm",
    label: "Meeting time",
    formWrapperWidth: "200px",
    error: null,
    required: false,
    disabled: false
  },
  parameters: {
    docs: {
      description: {
        story: "Dropdown slots are generated every 15 minutes instead of the default 30."
      }
    }
  }
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Error State",
  render: args => ({
    components: {
      FusionTimePicker
    },
    setup() {
      const model = ref("");
      return {
        args,
        model
      };
    },
    template: \`<FusionTimePicker v-bind="args" v-model="model" />\`
  }),
  args: {
    displayFormat: "12",
    interval: 30,
    size: "sm",
    label: "End time",
    formWrapperWidth: "200px",
    error: "Please select a valid time",
    required: true,
    disabled: false
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Disabled",
  render: args => ({
    components: {
      FusionTimePicker
    },
    setup() {
      const model = ref("10:30");
      return {
        args,
        model
      };
    },
    template: \`<FusionTimePicker v-bind="args" v-model="model" />\`
  }),
  args: {
    displayFormat: "12",
    interval: 30,
    size: "sm",
    label: "Time (disabled)",
    formWrapperWidth: "200px",
    error: null,
    required: false,
    disabled: true
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Format Comparison (same model)",
  render: args => ({
    components: {
      FusionTimePicker
    },
    setup() {
      const model = ref("14:30");
      return {
        args,
        model
      };
    },
    template: \`
      <div style="display: flex; gap: 24px; align-items: flex-end; flex-wrap: wrap;">
        <div>
          <FusionTimePicker v-bind="args" display-format="12" label="12h display" v-model="model" />
        </div>
        <div>
          <FusionTimePicker v-bind="args" display-format="24" label="24h display" v-model="model" />
        </div>
        <span style="font-size: 12px; color: #888; align-self: center;">
          shared model value: {{ model }}
        </span>
      </div>
    \`
  }),
  args: {
    interval: 30,
    size: "sm",
    formWrapperWidth: "180px",
    error: null,
    required: false,
    disabled: false
  },
  parameters: {
    docs: {
      description: {
        story: "Both pickers share the same \`ref\`. Selecting a slot in either one updates the shared model and the other picker's display re-syncs automatically. The emitted value is always \`HH:mm\`."
      }
    }
  }
}`,...m.parameters?.docs?.source}}};const y=["Default","Format24h","Format12hPreseeded","FifteenMinuteInterval","WithError","Disabled","FormatComparison"];export{s as Default,d as Disabled,i as FifteenMinuteInterval,o as Format12hPreseeded,t as Format24h,m as FormatComparison,l as WithError,y as __namedExportsOrder,c as default};
