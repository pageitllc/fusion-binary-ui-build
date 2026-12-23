import{k as e,r as n}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const v={title:"Fusion/Forms/Selection/FusionButtonTab",component:e,tags:["autodocs"],parameters:{docs:{description:{component:`
FusionButtonTab is a card-style radio option with a **title** and **description**.

It selects **one option from a group**, like FusionRadio, but the whole card is clickable.

---

## Features

- Title + description (props or slots)
- Controlled \`modelValue\`
- Stretches to fill its container on its own
- Inside a \`display:flex\` row, every tab takes an equal share of the width and the title/description wrap to fit
- Sizes: sm, md, lg
- Disabled and readonly states
- Custom accent \`color\`
- Keyboard accessible (native radio underneath)

---

## Basic Usage

\`\`\`vue
<FusionButtonTab
  v-model="strategy"
  value="round-robin"
  title="Round robin"
  description="Distribute new leads evenly across reps, one at a time."
/>
\`\`\`

---

## In a flex row

\`\`\`vue
<div style="display:flex; gap:12px;">
  <FusionButtonTab v-model="strategy" value="round-robin" title="Round robin" description="..." />
  <FusionButtonTab v-model="strategy" value="manual" title="Manual assignment" description="..." />
  <FusionButtonTab v-model="strategy" value="load" title="Load balanced" description="..." />
</div>
\`\`\`
        `}}},argTypes:{value:{control:"text",description:"The value associated with this option."},title:{control:"text",description:"Bold heading text."},description:{control:"text",description:"Muted supporting text under the title."},size:{control:"select",options:["sm","md","lg"],description:"Controls padding, radio size and font sizes."},disabled:{control:"boolean",description:"Disables the option."},readonly:{control:"boolean",description:"Visible but not clickable. Unlike disabled, it isn't dimmed."},color:{control:"color",description:"Accent color for the ring, dot, border and tint once checked."}}},p=[{value:"round-robin",title:"Round robin",description:"Distribute new leads evenly across reps, one at a time."},{value:"manual",title:"Manual assignment",description:"Leads stay unassigned until a manager picks them up."},{value:"load",title:"Load balanced",description:"Send each new lead to whoever has the fewest open leads."}],o={args:{value:"round-robin",title:"Round robin",description:"Distribute new leads evenly across reps, one at a time.",size:"md",disabled:!1,readonly:!1},render:t=>({components:{FusionButtonTab:e},setup(){const c=n("round-robin");return{args:t,selected:c}},template:`
      <div style="max-width:720px;">
        <FusionButtonTab
          v-bind="args"
          :modelValue="selected"
          @update:modelValue="selected = $event"
        />
        <div style="margin-top:16px; font-size:14px;">Selected: {{ selected }}</div>
      </div>
    `})},s={render:()=>({components:{FusionButtonTab:e},setup(){return{selected:n("round-robin"),leadOptions:p}},template:`
      <div style="display:flex; flex-direction:column; gap:12px; max-width:720px;">
        <FusionButtonTab
          v-for="opt in leadOptions"
          :key="opt.value"
          v-model="selected"
          name="stacked"
          :value="opt.value"
          :title="opt.title"
          :description="opt.description"
        />
        <div style="font-size:14px;">Selected: {{ selected }}</div>
      </div>
    `})},a={render:()=>({components:{FusionButtonTab:e},setup(){return{selected:n("load"),leadOptions:p}},template:`
      <div style="display:flex; gap:12px; max-width:900px;">
        <FusionButtonTab
          v-for="opt in leadOptions"
          :key="opt.value"
          v-model="selected"
          name="flex-row"
          :value="opt.value"
          :title="opt.title"
          :description="opt.description"
        />
      </div>
    `})},i={render:()=>({components:{FusionButtonTab:e},setup(){return{selected:n("manual"),leadOptions:p}},template:`
      <div style="
        display:flex; gap:12px; width:700px; min-width:240px; max-width:100%;
        resize:horizontal; overflow:auto; padding:8px;
        border:1px dashed #cbd5e1; border-radius:8px;
      ">
        <FusionButtonTab
          v-for="opt in leadOptions"
          :key="opt.value"
          v-model="selected"
          name="resizable"
          :value="opt.value"
          :title="opt.title"
          :description="opt.description"
        />
      </div>
    `})},l={render:()=>({components:{FusionButtonTab:e},setup(){return{selected:n("md")}},template:`
      <div style="display:flex; gap:12px; max-width:900px; align-items:flex-start;">
        <FusionButtonTab v-model="selected" value="sm" size="sm" title="Small" description="Compact padding and text." />
        <FusionButtonTab v-model="selected" value="md" size="md" title="Medium" description="The default size." />
        <FusionButtonTab v-model="selected" value="lg" size="lg" title="Large" description="Roomier padding and text." />
      </div>
    `})},d={render:()=>({components:{FusionButtonTab:e},setup(){return{selected:n("a")}},template:`
      <div style="display:flex; gap:12px; max-width:900px;">
        <FusionButtonTab v-model="selected" value="a" title="Enabled" description="Click to select." />
        <FusionButtonTab v-model="selected" value="b" disabled title="Disabled" description="Can't be selected." />
        <FusionButtonTab :modelValue="'c'" value="c" readonly title="Readonly (checked)" description="Visible but not clickable." />
      </div>
    `})},r={render:()=>({components:{FusionButtonTab:e},setup(){return{selected:n("pro")}},template:`
      <div style="display:flex; gap:12px; max-width:720px;">
        <FusionButtonTab v-model="selected" value="starter" color="#16a34a">
          <template #title>Starter</template>
          <template #description>For small teams. <strong>$9</strong>/month.</template>
        </FusionButtonTab>

        <FusionButtonTab v-model="selected" value="pro" color="#16a34a">
          <template #title>Pro <span style="font-size:11px; color:#16a34a;">Popular</span></template>
          <template #description>For growing teams. <strong>$29</strong>/month.</template>
        </FusionButtonTab>
      </div>
    `})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    value: "round-robin",
    title: "Round robin",
    description: "Distribute new leads evenly across reps, one at a time.",
    size: "md",
    disabled: false,
    readonly: false
  },
  render: args => ({
    components: {
      FusionButtonTab
    },
    setup() {
      const selected = ref<string | number>("round-robin");
      return {
        args,
        selected
      };
    },
    template: \`
      <div style="max-width:720px;">
        <FusionButtonTab
          v-bind="args"
          :modelValue="selected"
          @update:modelValue="selected = $event"
        />
        <div style="margin-top:16px; font-size:14px;">Selected: {{ selected }}</div>
      </div>
    \`
  })
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionButtonTab
    },
    setup() {
      const selected = ref<string | number>("round-robin");
      return {
        selected,
        leadOptions
      };
    },
    template: \`
      <div style="display:flex; flex-direction:column; gap:12px; max-width:720px;">
        <FusionButtonTab
          v-for="opt in leadOptions"
          :key="opt.value"
          v-model="selected"
          name="stacked"
          :value="opt.value"
          :title="opt.title"
          :description="opt.description"
        />
        <div style="font-size:14px;">Selected: {{ selected }}</div>
      </div>
    \`
  })
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionButtonTab
    },
    setup() {
      const selected = ref<string | number>("load");
      return {
        selected,
        leadOptions
      };
    },
    template: \`
      <div style="display:flex; gap:12px; max-width:900px;">
        <FusionButtonTab
          v-for="opt in leadOptions"
          :key="opt.value"
          v-model="selected"
          name="flex-row"
          :value="opt.value"
          :title="opt.title"
          :description="opt.description"
        />
      </div>
    \`
  })
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionButtonTab
    },
    setup() {
      const selected = ref<string | number>("manual");
      return {
        selected,
        leadOptions
      };
    },
    template: \`
      <div style="
        display:flex; gap:12px; width:700px; min-width:240px; max-width:100%;
        resize:horizontal; overflow:auto; padding:8px;
        border:1px dashed #cbd5e1; border-radius:8px;
      ">
        <FusionButtonTab
          v-for="opt in leadOptions"
          :key="opt.value"
          v-model="selected"
          name="resizable"
          :value="opt.value"
          :title="opt.title"
          :description="opt.description"
        />
      </div>
    \`
  })
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionButtonTab
    },
    setup() {
      const selected = ref<string | number>("md");
      return {
        selected
      };
    },
    template: \`
      <div style="display:flex; gap:12px; max-width:900px; align-items:flex-start;">
        <FusionButtonTab v-model="selected" value="sm" size="sm" title="Small" description="Compact padding and text." />
        <FusionButtonTab v-model="selected" value="md" size="md" title="Medium" description="The default size." />
        <FusionButtonTab v-model="selected" value="lg" size="lg" title="Large" description="Roomier padding and text." />
      </div>
    \`
  })
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionButtonTab
    },
    setup() {
      const selected = ref<string | number>("a");
      return {
        selected
      };
    },
    template: \`
      <div style="display:flex; gap:12px; max-width:900px;">
        <FusionButtonTab v-model="selected" value="a" title="Enabled" description="Click to select." />
        <FusionButtonTab v-model="selected" value="b" disabled title="Disabled" description="Can't be selected." />
        <FusionButtonTab :modelValue="'c'" value="c" readonly title="Readonly (checked)" description="Visible but not clickable." />
      </div>
    \`
  })
}`,...d.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionButtonTab
    },
    setup() {
      const selected = ref<string | number>("pro");
      return {
        selected
      };
    },
    template: \`
      <div style="display:flex; gap:12px; max-width:720px;">
        <FusionButtonTab v-model="selected" value="starter" color="#16a34a">
          <template #title>Starter</template>
          <template #description>For small teams. <strong>$9</strong>/month.</template>
        </FusionButtonTab>

        <FusionButtonTab v-model="selected" value="pro" color="#16a34a">
          <template #title>Pro <span style="font-size:11px; color:#16a34a;">Popular</span></template>
          <template #description>For growing teams. <strong>$29</strong>/month.</template>
        </FusionButtonTab>
      </div>
    \`
  })
}`,...r.parameters?.docs?.source}}};const b=["Playground","Stacked","FlexRow","Resizable","Sizes","States","CustomColorAndSlots"];export{r as CustomColorAndSlots,a as FlexRow,o as Playground,i as Resizable,l as Sizes,s as Stacked,d as States,b as __namedExportsOrder,v as default};
