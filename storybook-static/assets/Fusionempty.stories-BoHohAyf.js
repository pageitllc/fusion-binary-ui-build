import{c as y,bl as v,S as b,bm as g}from"./iframe-CyvmX4AN.js";import{F as u}from"./file-plus-ZJxRM9rE.js";import{B as C}from"./building-complex-CQDlH5FR.js";import"./preload-helper-Ct5FWWRu.js";/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k={name:"folder-open",size:24,node:[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]},x=y(k);/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w={name:"inbox",size:24,node:[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12",key:"o97t9d"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}]]},h=y(w),N={title:"Fusion/Feedback/FusionEmpty",component:g,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:`
The **FusionEmpty** component displays an empty state that fills its parent container — no fixed height or width is set, so it stretches to whatever space is available.

It supports three visual types, three sizes, and three variants, with optional primary and secondary actions rendered using \`FusionButton\`.

---

### Key Features
- Fills parent container (\`width: 100%; height: 100%\`)
- Three **sizes**: \`sm\`, \`md\` (default), \`lg\`
- Three **variants**: \`default\`, \`subtle\`, \`minimal\`
- **Visual** slot: icon component, image, or none
- **Primary action** rendered as a primary \`FusionButton\`
- **Secondary actions** rendered as secondary \`FusionButton\` instances
- **Default slot** for custom content that doesn't fit title/description (a details card, an info callout)
- **\`cards\`** prop — renders a list of \`FusionInfoCard\` rows below the actions, for picker-style empty states ("select a workspace")

---

### Example Usage

\`\`\`vue
<script setup lang="ts">
import FusionEmpty from "@/components/empty/FusionEmpty.vue";
import { Inbox } from "@lucide/vue";
<\/script>

<template>
  <!-- Icon + actions -->
  <FusionEmpty
    title="No items yet"
    description="Create your first item to get started."
    :visual="{ type: 'icon', value: Inbox }"
    :primaryAction="{ label: 'Create item', onClick: () => {} }"
    :secondaryActions="[{ label: 'Learn more', onClick: () => {} }]"
  />

  <!-- Image visual -->
  <FusionEmpty
    title="Nothing here"
    :visual="{ type: 'image', src: '/empty.svg', alt: 'Empty state illustration' }"
    size="lg"
  />

  <!-- Minimal — text only, no visual, compact -->
  <FusionEmpty
    title="No results"
    variant="minimal"
  />
</template>
\`\`\`
        `}}},argTypes:{title:{control:"text",description:"Main heading of the empty state"},description:{control:"text",description:"Supporting description text"},size:{control:"select",options:["sm","md","lg"],description:"Controls padding, icon size, and font sizes"},variant:{control:"select",options:["default","subtle","minimal"],description:"`default` — standard with background. `subtle` — transparent, dimmed text. `minimal` — no visual, compact, text-only."},visual:{control:"object",description:"Visual indicator: `{ type: 'icon', value: Component }`, `{ type: 'image', src, alt }`, or `{ type: 'none' }`"},primaryAction:{control:"object",description:"Primary CTA rendered as a `FusionButton`"},secondaryActions:{control:"object",description:"Optional secondary actions rendered as secondary `FusionButton` instances"},cards:{control:"object",description:"Optional list of `{ title, description?, image?, initial?, color?, onClick? }` rendered as `FusionInfoCard` rows below the actions"}},decorators:[()=>({template:'<div style="width: 100%; height: 320px;"><story /></div>'})]},e={args:{title:"No items yet",description:"Create your first item to get started.",visual:{type:"icon",value:h},primaryAction:{label:"Create item",onClick:()=>{}},secondaryActions:[{label:"Learn more",onClick:()=>{}}],size:"md",variant:"default"}},t={args:{title:"Nothing here",visual:{type:"icon",value:x},primaryAction:{label:"Add folder",onClick:()=>{}},size:"md",variant:"default"}},i={args:{title:"No results found",description:"Try adjusting your filters or search terms.",visual:{type:"icon",value:b},primaryAction:{label:"Clear filters",onClick:()=>{}},size:"md",variant:"default"}},a={args:{title:"Something went wrong",description:"We couldn't load your data. Please try again.",visual:{type:"icon",value:v},primaryAction:{label:"Retry",onClick:()=>{}},size:"md",variant:"default"}},o={args:{title:"Your workspace is empty",description:"Upload files or invite teammates to get started.",visual:{type:"image",src:"https://illustrations.popsy.co/gray/work-from-home.svg",alt:"Empty workspace illustration"},primaryAction:{label:"Upload files",onClick:()=>{}},secondaryActions:[{label:"Invite team",onClick:()=>{}}],size:"lg",variant:"default"}},r={args:{title:"No documents found",description:"Start by creating your first document.",visual:{type:"none"},primaryAction:{label:"New document",onClick:()=>{}},size:"md",variant:"default"}},d={args:{title:"Nothing here",description:"Add something to get started.",visual:{type:"icon",value:u},primaryAction:{label:"Add",onClick:()=>{}},size:"sm",variant:"default"},decorators:[()=>({template:'<div style="width: 100%; height: 180px;"><story /></div>'})]},p={args:{title:"Nothing here",description:"Add something to get started.",visual:{type:"icon",value:u},primaryAction:{label:"Add",onClick:()=>{}},size:"md",variant:"default"}},m={args:{title:"Nothing here",description:"Add something to get started.",visual:{type:"icon",value:u},primaryAction:{label:"Add",onClick:()=>{}},size:"lg",variant:"default"},decorators:[()=>({template:'<div style="width: 100%; height: 480px;"><story /></div>'})]},s={args:{title:"No activity yet",description:"Actions performed here will show up in this feed.",visual:{type:"icon",value:h},size:"md",variant:"subtle"}},n={args:{title:"No results",description:"Try a different search.",size:"md",variant:"minimal"},decorators:[()=>({template:'<div style="width: 100%; height: 120px;"><story /></div>'})]},l={args:{title:"Select a workspace",description:"Choose which workspace to open.",visual:{type:"icon",value:C},variant:"minimal",cards:[{title:"Tommy",description:"tommy",color:"#2563eb",onClick:()=>{}},{title:"Acme Studio",description:"acme-studio",color:"#16a34a",onClick:()=>{}},{title:"North Wind Co",description:"north-wind",color:"#d97706",onClick:()=>{}}]},decorators:[()=>({template:'<div style="width: 100%; height: 520px;"><story /></div>'})]},c={render:f=>({components:{FusionEmpty:g},setup(){return{args:f}},template:`
      <FusionEmpty v-bind="args">
        <div style="background: var(--fu-modal-surface); border: 1px solid var(--fu-border); border-radius: var(--fu-rounded-lg); padding: 16px; text-align: left;">
          <div style="display: flex; justify-content: space-between; padding: 6px 0;">
            <span style="color: var(--fu-color-text-muted); font-size: 13px;">Reason</span>
            <span style="font-size: 13px;">Payment failed</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 6px 0; border-top: 1px solid var(--fu-border);">
            <span style="color: var(--fu-color-text-muted); font-size: 13px;">Suspended on</span>
            <span style="font-size: 13px;">Jan 12, 2026</span>
          </div>
        </div>
      </FusionEmpty>
    `}),args:{title:"Access Suspended",description:"Your access to this workspace has been suspended.",visual:{type:"icon",value:v},primaryAction:{label:"Contact support",onClick:()=>{}}},decorators:[()=>({template:'<div style="width: 100%; height: 480px;"><story /></div>'})]};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    title: "No items yet",
    description: "Create your first item to get started.",
    visual: {
      type: "icon",
      value: Inbox
    },
    primaryAction: {
      label: "Create item",
      onClick: () => {}
    },
    secondaryActions: [{
      label: "Learn more",
      onClick: () => {}
    }],
    size: "md",
    variant: "default"
  }
}`,...e.parameters?.docs?.source},description:{story:"Default empty state with an icon visual and both action types.",...e.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Nothing here",
    visual: {
      type: "icon",
      value: FolderOpen
    },
    primaryAction: {
      label: "Add folder",
      onClick: () => {}
    },
    size: "md",
    variant: "default"
  }
}`,...t.parameters?.docs?.source},description:{story:"Icon empty state without a description.",...t.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    title: "No results found",
    description: "Try adjusting your filters or search terms.",
    visual: {
      type: "icon",
      value: Search
    },
    primaryAction: {
      label: "Clear filters",
      onClick: () => {}
    },
    size: "md",
    variant: "default"
  }
}`,...i.parameters?.docs?.source},description:{story:"No results found — typical search empty state.",...i.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Something went wrong",
    description: "We couldn't load your data. Please try again.",
    visual: {
      type: "icon",
      value: AlertCircle
    },
    primaryAction: {
      label: "Retry",
      onClick: () => {}
    },
    size: "md",
    variant: "default"
  }
}`,...a.parameters?.docs?.source},description:{story:"Error-style empty state using the AlertCircle icon.",...a.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Your workspace is empty",
    description: "Upload files or invite teammates to get started.",
    visual: {
      type: "image",
      src: "https://illustrations.popsy.co/gray/work-from-home.svg",
      alt: "Empty workspace illustration"
    },
    primaryAction: {
      label: "Upload files",
      onClick: () => {}
    },
    secondaryActions: [{
      label: "Invite team",
      onClick: () => {}
    }],
    size: "lg",
    variant: "default"
  }
}`,...o.parameters?.docs?.source},description:{story:"Empty state with an image illustration.",...o.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    title: "No documents found",
    description: "Start by creating your first document.",
    visual: {
      type: "none"
    },
    primaryAction: {
      label: "New document",
      onClick: () => {}
    },
    size: "md",
    variant: "default"
  }
}`,...r.parameters?.docs?.source},description:{story:"No visual — text and actions only.",...r.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Nothing here",
    description: "Add something to get started.",
    visual: {
      type: "icon",
      value: FilePlus
    },
    primaryAction: {
      label: "Add",
      onClick: () => {}
    },
    size: "sm",
    variant: "default"
  },
  decorators: [() => ({
    template: '<div style="width: 100%; height: 180px;"><story /></div>'
  })]
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Nothing here",
    description: "Add something to get started.",
    visual: {
      type: "icon",
      value: FilePlus
    },
    primaryAction: {
      label: "Add",
      onClick: () => {}
    },
    size: "md",
    variant: "default"
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Nothing here",
    description: "Add something to get started.",
    visual: {
      type: "icon",
      value: FilePlus
    },
    primaryAction: {
      label: "Add",
      onClick: () => {}
    },
    size: "lg",
    variant: "default"
  },
  decorators: [() => ({
    template: '<div style="width: 100%; height: 480px;"><story /></div>'
  })]
}`,...m.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: "No activity yet",
    description: "Actions performed here will show up in this feed.",
    visual: {
      type: "icon",
      value: Inbox
    },
    size: "md",
    variant: "subtle"
  }
}`,...s.parameters?.docs?.source},description:{story:`Subtle — transparent background, slightly dimmed content.
Use inside cards or panels that already have a background.`,...s.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    title: "No results",
    description: "Try a different search.",
    size: "md",
    variant: "minimal"
  },
  decorators: [() => ({
    template: '<div style="width: 100%; height: 120px;"><story /></div>'
  })]
}`,...n.parameters?.docs?.source},description:{story:`Minimal — no visual, compact padding, heavily dimmed text.
Use for small containers like sidebars or table cells.`,...n.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Select a workspace",
    description: "Choose which workspace to open.",
    visual: {
      type: "icon",
      value: Building2
    },
    variant: "minimal",
    cards: [{
      title: "Tommy",
      description: "tommy",
      color: "#2563eb",
      onClick: () => {}
    }, {
      title: "Acme Studio",
      description: "acme-studio",
      color: "#16a34a",
      onClick: () => {}
    }, {
      title: "North Wind Co",
      description: "north-wind",
      color: "#d97706",
      onClick: () => {}
    }]
  },
  decorators: [() => ({
    template: '<div style="width: 100%; height: 520px;"><story /></div>'
  })]
}`,...l.parameters?.docs?.source},description:{story:'`cards` renders a list of `FusionInfoCard` rows below the actions —\na picker-style empty state, e.g. "you have no active workspace, pick one".',...l.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FusionEmpty
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <FusionEmpty v-bind="args">
        <div style="background: var(--fu-modal-surface); border: 1px solid var(--fu-border); border-radius: var(--fu-rounded-lg); padding: 16px; text-align: left;">
          <div style="display: flex; justify-content: space-between; padding: 6px 0;">
            <span style="color: var(--fu-color-text-muted); font-size: 13px;">Reason</span>
            <span style="font-size: 13px;">Payment failed</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 6px 0; border-top: 1px solid var(--fu-border);">
            <span style="color: var(--fu-color-text-muted); font-size: 13px;">Suspended on</span>
            <span style="font-size: 13px;">Jan 12, 2026</span>
          </div>
        </div>
      </FusionEmpty>
    \`
  }),
  args: {
    title: "Access Suspended",
    description: "Your access to this workspace has been suspended.",
    visual: {
      type: "icon",
      value: AlertCircle
    },
    primaryAction: {
      label: "Contact support",
      onClick: () => {}
    }
  },
  decorators: [() => ({
    template: '<div style="width: 100%; height: 480px;"><story /></div>'
  })]
}`,...c.parameters?.docs?.source},description:{story:`The default slot accepts arbitrary custom content — here, a details
card and an info callout that don't fit the title/description shape.`,...c.parameters?.docs?.description}}};const E=["WithIcon","WithIconNoDescription","SearchEmpty","ErrorState","WithImage","NoVisual","SizeSmall","SizeMedium","SizeLarge","VariantSubtle","VariantMinimal","WithCards","WithCustomContent"];export{a as ErrorState,r as NoVisual,i as SearchEmpty,m as SizeLarge,p as SizeMedium,d as SizeSmall,n as VariantMinimal,s as VariantSubtle,l as WithCards,c as WithCustomContent,e as WithIcon,t as WithIconNoDescription,o as WithImage,E as __namedExportsOrder,N as default};
