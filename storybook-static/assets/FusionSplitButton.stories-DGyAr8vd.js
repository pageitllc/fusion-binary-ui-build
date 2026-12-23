import{c as w,bh as i,r,ac as y,G as S,bi as O,P as A,b6 as z,bj as U,bk as I}from"./iframe-CyvmX4AN.js";import{U as B}from"./user-Bv8TQC3b.js";import{M as F,B as x}from"./map-pin-dOwNNn4j.js";import{F as P}from"./funnel-6QtE3fAa.js";import{U as T}from"./users-BxaPexSZ.js";import{C as W}from"./copy-BwBHRQjK.js";import{S as L}from"./share-2-C4sQnRmD.js";import"./preload-helper-Ct5FWWRu.js";/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N={name:"save",size:24,node:[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]},G=w(N);/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _={name:"undo-2",size:24,node:[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]]},E=w(_),Q={title:"Fusion/Buttons/FusionSplitButton",component:i,tags:["autodocs"],parameters:{docs:{description:{component:`
The **FusionSplitButton** combines a primary action with a dropdown of secondary actions.

It follows the **same sizing, variant, and styling system as \`FusionButton\`**, so it fits perfectly into your design system.

---

## Features

- Primary action + dropdown actions
- Flat \`options\` or grouped \`groups\` (headings + dividers, like \`DropdownMenu\`)
- Items support \`icon\`, \`description\`, \`selected\` (check mark) and \`disabled\`
- Icon or image options
- Teleported dropdown
- Smart positioning: flips upwards when there isn't room below, scrolls when the menu is taller than the screen
- Keyboard: Tab to the toggle, Enter / Space / Arrow Down to open, arrows to move, Enter to pick, Escape to close
- ARIA: \`role="menu"\`, \`menuitem\` / \`menuitemradio\`, \`aria-haspopup\` on the toggle, \`ariaLabel\` prop
- \`badge\` slot for a small dot or badge next to the main label
- Size variants: \`sm | md | lg\`
- Style variants: \`solid | subtle | outline | ghost | danger\`
- Optional custom background color
- Optional button width
- Fully typed with TypeScript
- Dropdown options can have individual \`onClick\` handlers

---

### Example Usage

\`\`\`vue
<template>
  <FusionSplitButton
    :options="options"
    @main-action="handleMainAction"
    buttonWidth="200px"
    variant="solid"
    size="md"
  >
    Save
  </FusionSplitButton>
</template>

<script setup lang="ts">
import FusionSplitButton from "@/components/splitButton/FusionSplitButton.vue";
import { User, MapPin, Briefcase } from "@lucide/vue";

function openAssignModal() {
  alert('Assign User clicked');
}

function openMoveModal() {
  alert('Move Location clicked');
}

function openMarketingModal() {
  alert('Marketing Team clicked');
}

const options = [
  {
    label: "Assign User",
    value: "assign",
    type: "icon",
    icon: User,
    onClick: openAssignModal,
  },
  {
    label: "Move Location",
    value: "move",
    type: "icon",
    icon: MapPin,
    onClick: openMoveModal,
  },
  {
    label: "Marketing Team",
    value: "marketing",
    type: "icon",
    icon: Briefcase,
    onClick: openMarketingModal,
  },
];

function handleMainAction() {
  alert("Main action clicked");
}
<\/script>
\`\`\`
`}}},argTypes:{options:{control:"object",description:"Flat list of dropdown options with label, value, and optional icon or image."},groups:{control:"object",description:"Labelled sections (`{ label?, actions[] }`) with dividers between them. When given, it is used instead of `options`."},ariaLabel:{control:"text",description:'Accessible name for the toggle and the menu. Defaults to "Toggle dropdown".'},align:{control:"select",options:["left","center","right"],description:"Which edge of the button the menu lines up with."},size:{control:"select",options:["sm","md","lg"],description:"Controls the size of the split button."},variant:{control:"select",options:["solid","subtle","outline","ghost","danger"],description:"Visual style variant (same as FusionButton)."},color:{control:"color",description:"Optional custom background color (solid variant only)."},buttonWidth:{control:"text",description:"Optional width for the button wrapper (e.g., '200px', '100%')."},disabled:{control:"boolean",description:"Disables both the main button and dropdown."}}},h=[{label:"Assign User",value:"assign",type:"icon",icon:B},{label:"Move Location",value:"move",type:"icon",icon:F},{label:"Marketing Team",value:"marketing",type:"icon",icon:x}],H=[{label:"Alice",value:"a",type:"image",imageUrl:"/src/stories/assets/avatars/d1499909450ba526d5297e3ebc7f6d07.png"},{label:"Ben",value:"b",type:"image",imageUrl:"/src/stories/assets/avatars/70a23294beb91b4ad5a439e2c6ea5a6d.png"},{label:"Charlie",value:"c",type:"image",imageUrl:"/src/stories/assets/avatars/cae99bb14b21ec41ecf03b58f59ff292.png"}],c={args:{options:h,size:"md",variant:"solid",buttonWidth:"180px"},render:n=>({components:{FusionSplitButton:i},setup(){const t=r(null);function a(s){t.value=s.value}function o(){alert("Main action clicked")}return{args:n,selected:t,handleSelect:a,handleMainAction:o}},template:`
      <FusionSplitButton
        v-bind="args"
        @select="handleSelect"
        @main-action="handleMainAction"
      >
        Save
      </FusionSplitButton>

      <p style="margin-top: 8px">Selected: {{ selected }}</p>
    `})},p={render:()=>({components:{FusionSplitButton:i},setup(){return{baseOptions:h}},template:`
      <div style="display: flex; gap: 12px; flex-wrap: wrap">
        <FusionSplitButton variant="solid" :options="baseOptions">Solid</FusionSplitButton>
        <FusionSplitButton variant="subtle" :options="baseOptions">Subtle</FusionSplitButton>
        <FusionSplitButton variant="outline" :options="baseOptions">Outline</FusionSplitButton>
        <FusionSplitButton variant="ghost" :options="baseOptions">Ghost</FusionSplitButton>
        <FusionSplitButton variant="danger" :options="baseOptions">Danger</FusionSplitButton>
      </div>
    `})},d={args:{options:h,variant:"solid",color:"#7c3aed",size:"md",buttonWidth:"500px"},render:n=>({components:{FusionSplitButton:i},setup(){return{args:n}},template:`
      <FusionSplitButton v-bind="args">
        Purple Action
      </FusionSplitButton>
    `})},u={args:{options:H,size:"lg",variant:"outline",buttonWidth:"220px"},render:n=>({components:{FusionSplitButton:i},setup(){const t=r(null);function a(o){t.value=o.value}return{args:n,selected:t,handleSelect:a}},template:`
      <FusionSplitButton
        v-bind="args"
        @select="handleSelect"
      >
        Assign
      </FusionSplitButton>

      <p style="margin-top: 8px">Selected: {{ selected }}</p>
    `})},v={args:{options:h,disabled:!0,size:"md",variant:"solid"},render:n=>({components:{FusionSplitButton:i},template:`
      <FusionSplitButton v-bind="args">
        Disabled
      </FusionSplitButton>
    `})},m={parameters:{docs:{description:{story:`
Pass \`groups\` instead of \`options\` for a menu with headings and dividers, shaped like \`DropdownMenu\`'s \`groups\`.
Leave \`label\` out for a group with no heading (here, *Delete view…*).

Items can show a \`description\`, a check (\`selected\`) and can be \`disabled\`. Disabled items are skipped by the arrow keys.
An item's \`onClick\` runs first, then \`select\` is emitted, then the menu closes.

The \`badge\` slot shows the "unsaved changes" dot inside the main part. Toggle **Changed** to see the *Changes* group and the solid variant.

\`\`\`vue
<FusionSplitButton
  :groups="groups"
  :variant="changed ? 'solid' : 'outline'"
  size="sm"
  align="right"
  ariaLabel="Saved views and view options"
  @main-action="saveChanges"
>
  {{ active ? active.name : "Saved views" }}
  <template #badge>
    <span v-if="changed" class="dot" />
  </template>
</FusionSplitButton>
\`\`\`
`}}},render:()=>({components:{FusionSplitButton:i},setup(){const n=[{id:"hot",name:"Hot leads",icon:O,shared:!1,isDefault:!0},{id:"gold",name:"Gold tier, no NDA",icon:P,shared:!1,isDefault:!1},{id:"next",name:"Starting next quarter",icon:T,shared:!0,isDefault:!1}],t=r("hot"),a=r(!1),o=r([]),s=e=>{o.value=[e,...o.value].slice(0,5)},f=e=>({label:e.name,value:e.id,icon:e.icon,description:e.isDefault?"Opens by default":void 0,selected:e.id===t.value,onClick:()=>{t.value=e.id,a.value=!1}}),k=S(()=>{const e=n.find(l=>l.id===t.value),b=[{label:"My views",actions:n.filter(l=>!l.shared).map(f)},{label:"Shared with workspace",actions:n.filter(l=>l.shared).map(f)}];return a.value&&b.push({label:"Changes",actions:[{label:"Save changes",value:"save",icon:G,disabled:!e,onClick:()=>a.value=!1},{label:"Save as new view…",value:"save-as",icon:A},{label:"Discard changes",value:"discard",icon:E,onClick:()=>a.value=!1}]}),e&&b.push({label:"This view",actions:[{label:"Rename",value:"rename",icon:z},{label:"Duplicate",value:"duplicate",icon:W},{label:"Open by default",value:"default",icon:U,disabled:e.isDefault},{label:e.shared?"Make personal":"Share with workspace",value:"share",icon:L},{label:"Close view",value:"close",icon:I,onClick:()=>t.value=null}]},{actions:[{label:"Delete view…",value:"delete",icon:y}]}),b}),M=S(()=>n.find(e=>e.id===t.value)?.name??"Saved views");function D(e){s(`select → ${e.value??e.label}`)}function C(){a.value?(a.value=!1,s("main-action → saved changes")):s("main-action")}return{groups:k,changed:a,activeName:M,log:o,onSelect:D,onMain:C}},template:`
      <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 16px; max-width: 520px">
        <div style="display: flex; gap: 8px; align-items: center">
          <label style="font-size: 13px; display: flex; gap: 6px; align-items: center">
            <input type="checkbox" v-model="changed" /> Changed
          </label>
          <FusionSplitButton
            :groups="groups"
            :variant="changed ? 'solid' : 'outline'"
            size="sm"
            align="right"
            ariaLabel="Saved views and view options"
            @main-action="onMain"
            @select="onSelect"
          >
            {{ activeName }}
            <template #badge>
              <span
                v-if="changed"
                aria-label="Unsaved changes"
                style="width: 6px; height: 6px; border-radius: 50%; background: currentColor; flex: none"
              />
            </template>
          </FusionSplitButton>
        </div>
        <ul style="font-size: 12px; margin: 0; padding: 0; list-style: none; opacity: 0.7; align-self: stretch">
          <li v-for="(line, i) in log" :key="i">{{ line }}</li>
        </ul>
      </div>
    `})},g={parameters:{docs:{description:{story:"When there isn't room below the button, the menu opens above it. When it doesn't fit either way, it uses the bigger side and scrolls."}}},render:()=>({components:{FusionSplitButton:i},setup(){return{groups:[{label:"Create",actions:[{label:"New lead",value:"lead",icon:B},{label:"New company",value:"company",icon:x}]},{label:"Move",actions:[{label:"Move location",value:"move",icon:F,description:"Pick a new office"}]},{actions:[{label:"Delete",value:"delete",icon:y}]}]}},template:`
      <div style="height: 360px; display: flex; align-items: flex-end">
        <FusionSplitButton :groups="groups" align="left" variant="subtle" size="md">Actions</FusionSplitButton>
      </div>
    `})};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    options: baseOptions,
    size: "md",
    variant: "solid",
    buttonWidth: "180px"
  },
  render: args => ({
    components: {
      FusionSplitButton
    },
    setup() {
      const selected = ref<string | number | null>(null);
      function handleSelect(option: Option) {
        selected.value = option.value;
      }
      function handleMainAction() {
        alert("Main action clicked");
      }
      return {
        args,
        selected,
        handleSelect,
        handleMainAction
      };
    },
    template: \`
      <FusionSplitButton
        v-bind="args"
        @select="handleSelect"
        @main-action="handleMainAction"
      >
        Save
      </FusionSplitButton>

      <p style="margin-top: 8px">Selected: {{ selected }}</p>
    \`
  })
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionSplitButton
    },
    setup() {
      return {
        baseOptions
      };
    },
    template: \`
      <div style="display: flex; gap: 12px; flex-wrap: wrap">
        <FusionSplitButton variant="solid" :options="baseOptions">Solid</FusionSplitButton>
        <FusionSplitButton variant="subtle" :options="baseOptions">Subtle</FusionSplitButton>
        <FusionSplitButton variant="outline" :options="baseOptions">Outline</FusionSplitButton>
        <FusionSplitButton variant="ghost" :options="baseOptions">Ghost</FusionSplitButton>
        <FusionSplitButton variant="danger" :options="baseOptions">Danger</FusionSplitButton>
      </div>
    \`
  })
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    options: baseOptions,
    variant: "solid",
    color: "#7c3aed",
    size: "md",
    buttonWidth: "500px"
  },
  render: args => ({
    components: {
      FusionSplitButton
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <FusionSplitButton v-bind="args">
        Purple Action
      </FusionSplitButton>
    \`
  })
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    options: avatarOptions,
    size: "lg",
    variant: "outline",
    buttonWidth: "220px"
  },
  render: args => ({
    components: {
      FusionSplitButton
    },
    setup() {
      const selected = ref<string | number | null>(null);
      function handleSelect(option: Option) {
        selected.value = option.value;
      }
      return {
        args,
        selected,
        handleSelect
      };
    },
    template: \`
      <FusionSplitButton
        v-bind="args"
        @select="handleSelect"
      >
        Assign
      </FusionSplitButton>

      <p style="margin-top: 8px">Selected: {{ selected }}</p>
    \`
  })
}`,...u.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    options: baseOptions,
    disabled: true,
    size: "md",
    variant: "solid"
  },
  render: args => ({
    components: {
      FusionSplitButton
    },
    template: \`
      <FusionSplitButton v-bind="args">
        Disabled
      </FusionSplitButton>
    \`
  })
}`,...v.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: \`
Pass \\\`groups\\\` instead of \\\`options\\\` for a menu with headings and dividers, shaped like \\\`DropdownMenu\\\`'s \\\`groups\\\`.
Leave \\\`label\\\` out for a group with no heading (here, *Delete view…*).

Items can show a \\\`description\\\`, a check (\\\`selected\\\`) and can be \\\`disabled\\\`. Disabled items are skipped by the arrow keys.
An item's \\\`onClick\\\` runs first, then \\\`select\\\` is emitted, then the menu closes.

The \\\`badge\\\` slot shows the "unsaved changes" dot inside the main part. Toggle **Changed** to see the *Changes* group and the solid variant.

\\\`\\\`\\\`vue
<FusionSplitButton
  :groups="groups"
  :variant="changed ? 'solid' : 'outline'"
  size="sm"
  align="right"
  ariaLabel="Saved views and view options"
  @main-action="saveChanges"
>
  {{ active ? active.name : "Saved views" }}
  <template #badge>
    <span v-if="changed" class="dot" />
  </template>
</FusionSplitButton>
\\\`\\\`\\\`
\`
      }
    }
  },
  render: () => ({
    components: {
      FusionSplitButton
    },
    setup() {
      const views = [{
        id: "hot",
        name: "Hot leads",
        icon: Star,
        shared: false,
        isDefault: true
      }, {
        id: "gold",
        name: "Gold tier, no NDA",
        icon: Filter,
        shared: false,
        isDefault: false
      }, {
        id: "next",
        name: "Starting next quarter",
        icon: Users,
        shared: true,
        isDefault: false
      }];
      const activeId = ref<string | null>("hot");
      const changed = ref(false);
      const log = ref<string[]>([]);
      const say = (msg: string) => {
        log.value = [msg, ...log.value].slice(0, 5);
      };
      const viewItem = (v: (typeof views)[number]) => ({
        label: v.name,
        value: v.id,
        icon: v.icon,
        description: v.isDefault ? "Opens by default" : undefined,
        selected: v.id === activeId.value,
        onClick: () => {
          activeId.value = v.id;
          changed.value = false;
        }
      });
      const groups = computed(() => {
        const active = views.find(v => v.id === activeId.value);
        const result: any[] = [{
          label: "My views",
          actions: views.filter(v => !v.shared).map(viewItem)
        }, {
          label: "Shared with workspace",
          actions: views.filter(v => v.shared).map(viewItem)
        }];
        if (changed.value) {
          result.push({
            label: "Changes",
            actions: [{
              label: "Save changes",
              value: "save",
              icon: Save,
              disabled: !active,
              onClick: () => changed.value = false
            }, {
              label: "Save as new view…",
              value: "save-as",
              icon: Plus
            }, {
              label: "Discard changes",
              value: "discard",
              icon: Undo2,
              onClick: () => changed.value = false
            }]
          });
        }
        if (active) {
          result.push({
            label: "This view",
            actions: [{
              label: "Rename",
              value: "rename",
              icon: Pencil
            }, {
              label: "Duplicate",
              value: "duplicate",
              icon: Copy
            }, {
              label: "Open by default",
              value: "default",
              icon: Pin,
              disabled: active.isDefault
            }, {
              label: active.shared ? "Make personal" : "Share with workspace",
              value: "share",
              icon: Share2
            }, {
              label: "Close view",
              value: "close",
              icon: X,
              onClick: () => activeId.value = null
            }]
          }, {
            actions: [{
              label: "Delete view…",
              value: "delete",
              icon: Trash2
            }]
          });
        }
        return result;
      });
      const activeName = computed(() => views.find(v => v.id === activeId.value)?.name ?? "Saved views");
      function onSelect(item: {
        label: string;
        value?: string | number;
      }) {
        say(\`select → \${item.value ?? item.label}\`);
      }
      function onMain() {
        if (changed.value) {
          changed.value = false;
          say("main-action → saved changes");
        } else {
          say("main-action");
        }
      }
      return {
        groups,
        changed,
        activeName,
        log,
        onSelect,
        onMain
      };
    },
    template: \`
      <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 16px; max-width: 520px">
        <div style="display: flex; gap: 8px; align-items: center">
          <label style="font-size: 13px; display: flex; gap: 6px; align-items: center">
            <input type="checkbox" v-model="changed" /> Changed
          </label>
          <FusionSplitButton
            :groups="groups"
            :variant="changed ? 'solid' : 'outline'"
            size="sm"
            align="right"
            ariaLabel="Saved views and view options"
            @main-action="onMain"
            @select="onSelect"
          >
            {{ activeName }}
            <template #badge>
              <span
                v-if="changed"
                aria-label="Unsaved changes"
                style="width: 6px; height: 6px; border-radius: 50%; background: currentColor; flex: none"
              />
            </template>
          </FusionSplitButton>
        </div>
        <ul style="font-size: 12px; margin: 0; padding: 0; list-style: none; opacity: 0.7; align-self: stretch">
          <li v-for="(line, i) in log" :key="i">{{ line }}</li>
        </ul>
      </div>
    \`
  })
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "When there isn't room below the button, the menu opens above it. When it doesn't fit either way, it uses the bigger side and scrolls."
      }
    }
  },
  render: () => ({
    components: {
      FusionSplitButton
    },
    setup() {
      const groups = [{
        label: "Create",
        actions: [{
          label: "New lead",
          value: "lead",
          icon: User
        }, {
          label: "New company",
          value: "company",
          icon: Briefcase
        }]
      }, {
        label: "Move",
        actions: [{
          label: "Move location",
          value: "move",
          icon: MapPin,
          description: "Pick a new office"
        }]
      }, {
        actions: [{
          label: "Delete",
          value: "delete",
          icon: Trash2
        }]
      }];
      return {
        groups
      };
    },
    template: \`
      <div style="height: 360px; display: flex; align-items: flex-end">
        <FusionSplitButton :groups="groups" align="left" variant="subtle" size="md">Actions</FusionSplitButton>
      </div>
    \`
  })
}`,...g.parameters?.docs?.source}}};const Y=["Default","Variants","CustomColor","WithAvatars","Disabled","WithGroups","OpensUpwards"];export{d as CustomColor,c as Default,v as Disabled,g as OpensUpwards,p as Variants,u as WithAvatars,m as WithGroups,Y as __namedExportsOrder,Q as default};
