import{c as l,a7 as s,aT as t}from"./iframe-CyvmX4AN.js";import{U as r}from"./user-Bv8TQC3b.js";import{S as p}from"./settings-C8HSH5QU.js";import"./preload-helper-Ct5FWWRu.js";/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c={name:"lock",size:24,node:[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]},d=l(c),f={title:"Fusion/Layout/FusionAccordion",component:t,tags:["autodocs"],parameters:{docs:{description:{component:`
The **FusionAccordion** component organizes content into expandable sections.  
It supports *single* or *multiple* open panels, icons, themes, and disabled states —  
all styled consistently with the Fusion design system.

---

### Features
- Expand/collapse sections individually  
- Optional \`single\` mode (auto-closes others)  
- Lucide icon support  
- Disabled item support  
- Theming support: \`default\` (bordered) or \`plain\` (flat)  
- Slot-based content structure  

---

### Props

| Prop | Type | Default | Description |
|------|------|----------|-------------|
| \`items\` | \`AccordionItem[]\` | — | Array of accordion items with keys, titles, and optional icons |
| \`defaultOpen\` | \`string[]\` | \`[]\` | Keys that should be open by default |
| \`type\` | \`'single' | 'multiple'\` | 'multiple' | Determines if only one panel can stay open |
| \`theme\` | \`'default' | 'plain'\` | 'default' | Defines the visual appearance of the accordion |

---

### Example Usage

\`\`\`vue
<script setup lang="ts">
import { FusionAccordion } from "fusion-binary";
import { User, Settings, FileText } from "@lucide/vue";

const myAccordion = [
  { key: "profile", title: "Profile", icon: User },
  { key: "settings", title: "Settings", icon: Settings },
  { key: "docs", title: "Docs", icon: FileText, disabled: false },
  { key: "archived", title: "Archived", disabled: true },
];
<\/script>

<template>
  <!-- Default Theme -->
  <FusionAccordion :items="myAccordion" type="multiple" theme="default" :defaultOpen="['profile']">
    <template #profile>
      <h3>Profile</h3>
      <p>User profile content here.</p>
    </template>
    <template #settings>
      <h3>Settings</h3>
      <p>Manage preferences and configurations.</p>
    </template>
    <template #docs>
      <h3>Docs</h3>
      <p>Helpful guides and documentation.</p>
    </template>
    <template #archived>
      <h3>Archived</h3>
      <p>This section is disabled and cannot be expanded.</p>
    </template>
  </FusionAccordion>

  <!-- Plain Theme -->
  <FusionAccordion :items="myAccordion" type="single" theme="plain" />
</template>
\`\`\`

---

### Slots

| Slot | Description |
|------|-------------|
| \`#<item.key>\` | Content displayed when the corresponding accordion item is expanded |
        `}}}},n={render:e=>({components:{Accordion:t},setup(){return{args:e}},template:`
      <div style="padding: 2rem; max-width: 520px; margin: auto;">
        <Accordion v-bind="args">
          <template #profile>
            <p>This section contains profile details and personal information.</p>
          </template>
          <template #settings>
            <p>Settings for account configuration and notifications.</p>
          </template>
          <template #docs>
            <p>Documentation, guides, and frequently asked questions.</p>
          </template>
        </Accordion>
      </div>
    `}),args:{type:"multiple",defaultOpen:["profile"],theme:"default",items:[{key:"profile",title:"Profile",icon:r},{key:"settings",title:"Settings",icon:p},{key:"docs",title:"Docs",icon:s}]},parameters:{docs:{description:{story:"Multiple panels can be expanded at once. Icons are supported beside titles."}}}},i={render:e=>({components:{Accordion:t},setup(){return{args:e}},template:`
      <div style="padding: 2rem; max-width: 520px; margin: auto;">
        <Accordion v-bind="args">
          <template #overview>
            <p>This panel is open by default. Opening another closes this one.</p>
          </template>
          <template #details>
            <p>Details about the project, metrics, and analytics.</p>
          </template>
          <template #history>
            <p>Revision and activity history of your workspace.</p>
          </template>
        </Accordion>
      </div>
    `}),args:{type:"single",defaultOpen:["overview"],theme:"default",items:[{key:"overview",title:"Overview",icon:r},{key:"details",title:"Details",icon:p},{key:"history",title:"History",icon:s}]},parameters:{docs:{description:{story:"Single mode allows only one accordion section to be open at a time — ideal for compact layouts like sidebars or settings."}}}},o={render:e=>({components:{Accordion:t},setup(){return{args:e}},template:`
      <div style="padding: 2rem; max-width: 520px; margin: auto;">
        <Accordion v-bind="args">
          <template #intro>
            <p>This is a simple text-only accordion — no icons, minimal style.</p>
          </template>
          <template #details>
            <p>Clean and accessible design for basic content sections.</p>
          </template>
          <template #summary>
            <p>Perfect for documentation or help panels.</p>
          </template>
        </Accordion>
      </div>
    `}),args:{type:"multiple",theme:"default",items:[{key:"intro",title:"Introduction"},{key:"details",title:"Details"},{key:"summary",title:"Summary"}]},parameters:{docs:{description:{story:"Accordion example without icons — best for simple informational layouts."}}}},a={render:e=>({components:{Accordion:t},setup(){return{args:e}},template:`
      <div style="padding: 2rem; max-width: 520px; margin: auto;">
        <Accordion v-bind="args">
          <template #active>
            <p>This section is active and expandable.</p>
          </template>
          <template #locked>
            <p>This section is disabled and cannot be opened.</p>
          </template>
          <template #info>
            <p>General information and helpful tips go here.</p>
          </template>
        </Accordion>
      </div>
    `}),args:{type:"multiple",theme:"default",items:[{key:"active",title:"Active",icon:r},{key:"locked",title:"Locked",icon:d,disabled:!0},{key:"info",title:"Info",icon:s}]},parameters:{docs:{description:{story:"Demonstrates a disabled accordion item that cannot be opened or interacted with."}}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      Accordion
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <div style="padding: 2rem; max-width: 520px; margin: auto;">
        <Accordion v-bind="args">
          <template #profile>
            <p>This section contains profile details and personal information.</p>
          </template>
          <template #settings>
            <p>Settings for account configuration and notifications.</p>
          </template>
          <template #docs>
            <p>Documentation, guides, and frequently asked questions.</p>
          </template>
        </Accordion>
      </div>
    \`
  }),
  args: {
    type: "multiple",
    defaultOpen: ["profile"],
    theme: "default",
    items: [{
      key: "profile",
      title: "Profile",
      icon: User
    }, {
      key: "settings",
      title: "Settings",
      icon: Settings
    }, {
      key: "docs",
      title: "Docs",
      icon: FileText
    }] as AccordionItem[]
  },
  parameters: {
    docs: {
      description: {
        story: "Multiple panels can be expanded at once. Icons are supported beside titles."
      }
    }
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      Accordion
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <div style="padding: 2rem; max-width: 520px; margin: auto;">
        <Accordion v-bind="args">
          <template #overview>
            <p>This panel is open by default. Opening another closes this one.</p>
          </template>
          <template #details>
            <p>Details about the project, metrics, and analytics.</p>
          </template>
          <template #history>
            <p>Revision and activity history of your workspace.</p>
          </template>
        </Accordion>
      </div>
    \`
  }),
  args: {
    type: "single",
    defaultOpen: ["overview"],
    theme: "default",
    items: [{
      key: "overview",
      title: "Overview",
      icon: User
    }, {
      key: "details",
      title: "Details",
      icon: Settings
    }, {
      key: "history",
      title: "History",
      icon: FileText
    }] as AccordionItem[]
  },
  parameters: {
    docs: {
      description: {
        story: "Single mode allows only one accordion section to be open at a time — ideal for compact layouts like sidebars or settings."
      }
    }
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      Accordion
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <div style="padding: 2rem; max-width: 520px; margin: auto;">
        <Accordion v-bind="args">
          <template #intro>
            <p>This is a simple text-only accordion — no icons, minimal style.</p>
          </template>
          <template #details>
            <p>Clean and accessible design for basic content sections.</p>
          </template>
          <template #summary>
            <p>Perfect for documentation or help panels.</p>
          </template>
        </Accordion>
      </div>
    \`
  }),
  args: {
    type: "multiple",
    theme: "default",
    items: [{
      key: "intro",
      title: "Introduction"
    }, {
      key: "details",
      title: "Details"
    }, {
      key: "summary",
      title: "Summary"
    }] as AccordionItem[]
  },
  parameters: {
    docs: {
      description: {
        story: "Accordion example without icons — best for simple informational layouts."
      }
    }
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      Accordion
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <div style="padding: 2rem; max-width: 520px; margin: auto;">
        <Accordion v-bind="args">
          <template #active>
            <p>This section is active and expandable.</p>
          </template>
          <template #locked>
            <p>This section is disabled and cannot be opened.</p>
          </template>
          <template #info>
            <p>General information and helpful tips go here.</p>
          </template>
        </Accordion>
      </div>
    \`
  }),
  args: {
    type: "multiple",
    theme: "default",
    items: [{
      key: "active",
      title: "Active",
      icon: User
    }, {
      key: "locked",
      title: "Locked",
      icon: Lock,
      disabled: true
    }, {
      key: "info",
      title: "Info",
      icon: FileText
    }] as AccordionItem[]
  },
  parameters: {
    docs: {
      description: {
        story: "Demonstrates a disabled accordion item that cannot be opened or interacted with."
      }
    }
  }
}`,...a.parameters?.docs?.source}}};const h=["Default","SingleOpen","TextOnly","WithDisabled"];export{n as Default,i as SingleOpen,o as TextOnly,a as WithDisabled,h as __namedExportsOrder,f as default};
