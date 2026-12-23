import{c as p,aX as r}from"./iframe-CyvmX4AN.js";import{U as e}from"./user-Bv8TQC3b.js";import"./preload-helper-Ct5FWWRu.js";/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]},t=p(c),b={title:"Fusion/Forms/Selection/FuCombobox",component:r,tags:["autodocs"],argTypes:{placeholder:{control:"text",description:"Placeholder text when no option is selected"},options:{control:"object",description:"Array of options with { label, value, icon?, group? }"},modelValue:{control:"text",description:"v-model binding for selected value"},disabled:{control:"boolean",description:"Disables the combobox"}},parameters:{docs:{description:{component:`
The **Combobox** component in Fusion Binary is a searchable select input with support for:

- **Placeholder** → Shown when no option is selected  
- **Options as objects** → { label, value, icon?, group? }  
- **Searchable** → Filters options as you type  
- **Grouped Options** → Supports option groups with headings  
- **Disabled state** → Prevents interaction  
- **Custom slot** → Pass your own template for rendering options  

### Example Usage

\`\`\`vue
<script setup lang="ts">
import { FuCombobox } from "fusion-binary";
import { User, HelpCircle } from "@lucide/vue";

const groupedOptions = [
  { label: "John Doe", value: "john", group: "Users", icon: User },
  { label: "Jane Doe", value: "jane", group: "Users", icon: User },
  { label: "Sales", value: "sales", group: "Departments" },
  { label: "Marketing", value: "marketing", group: "Departments" },
];
<\/script>

<template>
  <!-- Basic -->
  <FuCombobox v-model="selected" :options="groupedOptions" placeholder="Select an option" />

  <!-- Disabled -->
  <FuCombobox :options="groupedOptions" placeholder="Disabled state" disabled />

  <!-- Custom slot -->
  <FuCombobox v-model="selected" :options="groupedOptions">
    <template #option="{ option }">
      <component v-if="option.icon" :is="option.icon" class="w-4 h-4" />
      <span class="ml-2 font-medium">{{ option.label }}</span>
    </template>
  </FuCombobox>
</template>
\`\`\`
        `}}}},o={args:{placeholder:"Select an option...",options:[{label:"John Doe",value:"john"},{label:"Jane Doe",value:"jane"},{label:"Michael Carter",value:"mcarter"},{label:"Sophia Lee",value:"slee"},{label:"David Johnson",value:"djohnson"},{label:"Emily Watson",value:"ewatson"},{label:"James Parker",value:"jparker"},{label:"Olivia Martinez",value:"omartinez"},{label:"Joshua Reed",value:"jreed"}],modelValue:null}},n={args:{placeholder:"Select a user",options:[{label:"John Doe",value:"john",icon:e},{label:"Jane Doe",value:"jane",icon:e},{label:"John Smith",value:"smith",icon:e},{label:"Need Help?",value:"help",icon:t}],modelValue:null}},a={render:i=>({components:{FuCombobox:r},setup(){return{args:i}},template:`
      <FuCombobox v-bind="args">
        <template #option="{ option }">
          <component v-if="option.icon" :is="option.icon" class="w-4 h-4" />
          <span class="ml-2 font-medium">{{ option.label }}</span>
        </template>
      </FuCombobox>
    `}),args:{placeholder:"Custom option render",options:[{label:"John Doe",value:"john",icon:e},{label:"Jane Doe",value:"jane",icon:e},{label:"John Smith",value:"smith",icon:e},{label:"Need Help?",value:"help",icon:t}],modelValue:null}},l={args:{placeholder:"Select from group...",options:[{label:"John Doe",value:"john",group:"Users",icon:e},{label:"Jane Doe",value:"jane",group:"Users",icon:e},{label:"Sales",value:"sales",group:"Departments"},{label:"Marketing",value:"marketing",group:"Departments"}],modelValue:null}},s={args:{placeholder:"Disabled input",options:[{label:"John Doe",value:"john",group:"Users",icon:e},{label:"Jane Doe",value:"jane",group:"Users",icon:e}],disabled:!0}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Select an option...",
    options: [{
      label: "John Doe",
      value: "john"
    }, {
      label: "Jane Doe",
      value: "jane"
    }, {
      label: "Michael Carter",
      value: "mcarter"
    }, {
      label: "Sophia Lee",
      value: "slee"
    }, {
      label: "David Johnson",
      value: "djohnson"
    }, {
      label: "Emily Watson",
      value: "ewatson"
    }, {
      label: "James Parker",
      value: "jparker"
    }, {
      label: "Olivia Martinez",
      value: "omartinez"
    }, {
      label: "Joshua Reed",
      value: "jreed"
    }],
    modelValue: null
  }
}`,...o.parameters?.docs?.source},description:{story:"Basic Combobox with placeholder and simple options",...o.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Select a user",
    options: [{
      label: "John Doe",
      value: "john",
      icon: User
    }, {
      label: "Jane Doe",
      value: "jane",
      icon: User
    }, {
      label: "John Smith",
      value: "smith",
      icon: User
    }, {
      label: "Need Help?",
      value: "help",
      icon: HelpCircle
    }],
    modelValue: null
  }
}`,...n.parameters?.docs?.source},description:{story:"Combobox with icons for options",...n.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FuCombobox
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <FuCombobox v-bind="args">
        <template #option="{ option }">
          <component v-if="option.icon" :is="option.icon" class="w-4 h-4" />
          <span class="ml-2 font-medium">{{ option.label }}</span>
        </template>
      </FuCombobox>
    \`
  }),
  args: {
    placeholder: "Custom option render",
    options: [{
      label: "John Doe",
      value: "john",
      icon: User
    }, {
      label: "Jane Doe",
      value: "jane",
      icon: User
    }, {
      label: "John Smith",
      value: "smith",
      icon: User
    }, {
      label: "Need Help?",
      value: "help",
      icon: HelpCircle
    }],
    modelValue: null
  }
}`,...a.parameters?.docs?.source},description:{story:"Custom Slot for rendering options (e.g. icons + styled labels)",...a.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Select from group...",
    options: [{
      label: "John Doe",
      value: "john",
      group: "Users",
      icon: User
    }, {
      label: "Jane Doe",
      value: "jane",
      group: "Users",
      icon: User
    }, {
      label: "Sales",
      value: "sales",
      group: "Departments"
    }, {
      label: "Marketing",
      value: "marketing",
      group: "Departments"
    }],
    modelValue: null
  }
}`,...l.parameters?.docs?.source},description:{story:"Grouped options",...l.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Disabled input",
    options: [{
      label: "John Doe",
      value: "john",
      group: "Users",
      icon: User
    }, {
      label: "Jane Doe",
      value: "jane",
      group: "Users",
      icon: User
    }],
    disabled: true
  }
}`,...s.parameters?.docs?.source},description:{story:"Disabled Combobox",...s.parameters?.docs?.description}}};const h=["Basic","WithIcons","CustomSlot","Grouped","Disabled"];export{o as Basic,a as CustomSlot,s as Disabled,l as Grouped,n as WithIcons,h as __namedExportsOrder,b as default};
