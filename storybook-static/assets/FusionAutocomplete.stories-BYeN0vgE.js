import{F as t}from"./FusionAutocomplete-BWoh1naa.js";import{F as S}from"./FusionDatePicker-PN3VsO9n.js";import{r as n}from"./iframe-CVabYZiE.js";import{U as A}from"./user-lb2gWpCA.js";import{B as F,M as k}from"./map-pin-COe7GRqQ.js";import"./FusionTextInput-DpU7fqlj.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./FuAvatar-CxuV1L_b.js";import"./dayjs.min-C8Kx736W.js";import"./_commonjsHelpers-CqkleIqs.js";import"./FusionButton-CxWJRBpJ.js";import"./FuTooltip-Cqj9JEvw.js";import"./floating-ui.dom-Bko5kdKq.js";import"./FusionActionButton-BAWz6HCf.js";import"./chevron-down-T7nYYrPD.js";import"./createLucideIcon-D2oPzTSn.js";import"./chevron-left-C7PMTCwX.js";import"./chevron-right-DytT5r5S.js";import"./preload-helper-Ct5FWWRu.js";const $={title:"Fusion/Forms/Text/FusionAutocomplete",component:t,tags:["autodocs"],parameters:{docs:{description:{component:`
The **FusionAutocomplete** component provides a flexible searchable select input that supports both **client-side** and **server-side (async)** search.

It is designed to scale from **small static lists** to **very large datasets (100k+ records)** without performance issues.

---

## Features

- Single or multiple selection  
- Optional search bar with auto-focus on open  
- Supports **client-side filtering** or **async backend search**  
- Teleported dropdown body  
- Supports **icons or image avatars**  
- Supports **grouped sections** with headers  
- Emits \`update:modelValue\` on selection  
- Emits \`search\` event in async mode  
- Fully typed with TypeScript  

---

## Search Modes

### 1. Client-side Search (Default)

By default, FusionAutocomplete filters the provided \`options\` array locally.

Use this when:
- The dataset is small
- All options are already available in memory

No additional configuration is required.

---

### 2. Async Search (Server-side)

When working with **large datasets** (e.g. users, companies, locations),
FusionAutocomplete can operate in **async mode**.

In async mode:
- The component **does not filter options locally**
- It emits a \`search\` event whenever the user types
- The **parent component is responsible** for querying the backend
- The dropdown updates when \`options\` change

This pattern supports **pagination, ranking, and remote search engines**.

---

## Async Props

| Prop | Type | Default | Description |
|-----|------|---------|-------------|
| \`async\` | \`boolean\` | \`false\` | Enables async search mode |
| \`minSearchLength\` | \`number\` | \`2\` | Minimum characters before search emits |
| \`loading\` | \`boolean\` | \`false\` | Displays loading state in dropdown |

---

## Async Usage Example

\`\`\`vue
<script setup>
import { ref } from "vue";
import FusionAutocomplete from "fusion-binary";

const options = ref([]);
const loading = ref(false);

async function searchUsers(query) {
  loading.value = true;

  const res = await fetch(\`/api/users?search=\${query}&limit=20\`);
  options.value = await res.json();

  loading.value = false;
}
<\/script>

<template>
  <FusionAutocomplete
    async
    searchable
    :options="options"
    :loading="loading"
    placeholder="Search users"
    searchPlaceholder="Type to search..."
    @search="searchUsers"
  />
</template>
\`\`\`

This approach allows FusionAutocomplete to scale to **hundreds of thousands of records** without performance degradation.

---

## Grouped Options

Pass \`groups\` instead of \`options\` to render sections with their own
headers (e.g. **People** + **Teams** in one dropdown) — the pattern used by
Slack's @mention picker, GitHub's reviewer picker, Linear's assignee
dropdown, etc.

- Each group is \`{ key, label, options }\`
- Search filters within each group; a group with zero matches is hidden entirely
- Two different groups can safely reuse the same \`value\` — selection is
  tracked by \`(value, group key)\` together, not \`value\` alone, so there's no
  collision risk
- If both \`groups\` and \`options\` are passed, \`groups\` takes priority

\`\`\`vue
<script setup>
import { ref } from "vue";
import FusionAutocomplete from "fusion-binary";

const groups = [
  {
    key: "people",
    label: "People",
    options: [
      { label: "Jane Cooper", value: "jane", type: "image", imageUrl: "..." },
      { label: "Wade Warren", value: "wade", type: "image", imageUrl: "..." },
    ],
  },
  {
    key: "teams",
    label: "Teams",
    options: [
      { label: "Marketing", value: "marketing", type: "icon", icon: Briefcase },
      { label: "Engineering", value: "engineering", type: "icon", icon: Briefcase },
    ],
  },
];

const model = ref(null);
<\/script>

<template>
  <FusionAutocomplete :groups="groups" v-model="model" placeholder="Assign to..." />
</template>
\`\`\`

---
        `}}}},s=[{label:"John Doe",value:"john",type:"icon",icon:A},{label:"Jane Smith",value:"jane",type:"icon",icon:A},{label:"Marketing Team",value:"marketing",type:"icon",icon:F},{label:"London Region",value:"london",type:"image"},{label:"New York Region",value:"ny",type:"icon",icon:k}],w=[{label:"Jane Cooper",value:"jane",type:"image",imageUrl:"https://picsum.photos/seed/jane/40/40"},{label:"Wade Warren",value:"wade",type:"image",imageUrl:"https://picsum.photos/seed/wade/40/40"},{label:"Esther Howard",value:"esther",type:"image"},{label:"Cameron Williamson",value:"cam",type:"image"},{label:"Brooklyn Simmons",value:"brook",type:"image",imageUrl:"https://picsum.photos/seed/brook/40/40"},{label:"Leslie Alexander",value:"leslie",type:"image"},{label:"Jenny Wilson",value:"jenny",type:"image",imageUrl:"https://picsum.photos/seed/jenny/40/40"},{label:"Guy Hawkins",value:"guy",type:"image"}],x=[{key:"people",label:"People",options:[{label:"Jane Cooper",value:"jane",type:"image",imageUrl:"https://picsum.photos/seed/jane/40/40"},{label:"Wade Warren",value:"wade",type:"image",imageUrl:"https://picsum.photos/seed/wade/40/40"},{label:"Esther Howard",value:"esther",type:"image"}]},{key:"teams",label:"Teams",options:[{label:"Marketing",value:"marketing",type:"image"},{label:"Jane's Team",value:"jane",type:"image"},{label:"London Region",value:"london",type:"image"}]}],m={args:{options:s,placeholder:"Select an option",searchPlaceholder:"Search...",noResultsText:"No results found",size:"sm"},render:e=>({components:{FusionAutocomplete:t},setup(){const o=n(null);return{args:e,model:o}},template:`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2">Selected: {{ model }}</p>
    `})},c={args:{options:w,placeholder:"Select a teammate",searchPlaceholder:"Search people...",size:"lg"},render:e=>({components:{FusionAutocomplete:t},setup(){const o=n(null);return{args:e,model:o}},template:`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2">Selected: {{ model?.label }}</p>
    `})},d={args:{options:s,multiple:!0,placeholder:"Add collaborators or regions",searchPlaceholder:"Search to add...",size:"sm"},render:e=>({components:{FusionAutocomplete:t},setup(){const o=n([]);return{args:e,model:o}},template:`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2">Selected: {{ model.map(i => i.label).join(', ') }}</p>
    `})},u={args:{async:!0,placeholder:"Search users",searchPlaceholder:"Type to search...",minSearchLength:2,size:"md"},render:e=>({components:{FusionAutocomplete:t},setup(){const o=n(null),p=n([]),a=n(!1);async function b(f){a.value=!0,await new Promise(l=>setTimeout(l,600)),p.value=s.filter(l=>l.label.toLowerCase().includes(f.toLowerCase())),a.value=!1}return{args:e,model:o,options:p,loading:a,search:b}},template:`
      <FusionAutocomplete
        v-bind="args"
        v-model="model"
        :options="options"
        :loading="loading"
        @search="search"
      />
      <p class="mt-2">Selected: {{ model }}</p>
    `})},h={args:{options:s,placeholder:"Select an option",label:"Assigned user",error:"This field is required",size:"md"},render:e=>({components:{FusionAutocomplete:t},setup(){const o=n(null);return{args:e,model:o}},template:`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2">Selected: {{ model }}</p>
    `})},g={args:{options:[{label:"Jane Cooper",value:"jane",type:"image",imageUrl:"https://picsum.photos/seed/jane/40/40",email:"jane.cooper@acme.com"},{label:"Wade Warren",value:"wade",type:"image",imageUrl:"https://picsum.photos/seed/wade/40/40",email:"wade.warren@acme.com"},{label:"Esther Howard",value:"esther",type:"image",email:"esther.howard@acme.com"},{label:"Cameron Williamson",value:"cam",type:"image",email:"cam.williamson@acme.com"},{label:"Brooklyn Simmons",value:"brook",type:"image",imageUrl:"https://picsum.photos/seed/brook/40/40",email:"brooklyn.simmons@acme.com"}],placeholder:"Select a contact",searchPlaceholder:"Search contacts...",size:"md",meta:"email"},render:e=>({components:{FusionAutocomplete:t},setup(){const o=n(null);return{args:e,model:o}},template:`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2" v-if="model">Selected: {{ model.label }} — {{ model.email }}</p>
    `})},v={args:{groups:x,placeholder:"Assign to...",searchPlaceholder:"Search people or teams...",label:"Assignee",size:"md"},render:e=>({components:{FusionAutocomplete:t},setup(){const o=n(null);return{args:e,model:o}},template:`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2" v-if="model">Selected: {{ model.label }} (from "{{ model.groupKey }}" group)</p>
    `})},y={args:{groups:x,multiple:!0,placeholder:"Add people or teams",searchPlaceholder:"Search to add...",size:"sm"},render:e=>({components:{FusionAutocomplete:t},setup(){const o=n([]);return{args:e,model:o}},template:`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2">
        Selected: {{ model.map(i => \`\${i.label} (\${i.groupKey})\`).join(', ') }}
      </p>
    `})},r={parameters:{docs:{description:{story:"`required` adds the red `*` after the label, matching FusionTextInput, and sets `aria-required` on the trigger. It's visual only: no validation."}}},render:()=>({components:{FusionAutocomplete:t},setup(){const e=n(null),o=n([]);return{pipeline:e,people:o,baseOptions:s}},template:`
      <div style="display: flex; flex-direction: column; gap: 16px; max-width: 320px">
        <FusionAutocomplete v-model="pipeline" :options="baseOptions" label="Pipeline" required size="sm" />
        <FusionAutocomplete v-model="people" :options="baseOptions" label="Team members" required multiple size="md" />
        <FusionAutocomplete v-model="pipeline" :options="baseOptions" label="Stage (input variant)" required variant="input" size="sm" />
      </div>
    `})},i={name:"Placeholder: single and multiple",parameters:{docs:{description:{story:"An empty picker shows its placeholder muted, so it doesn't look as if it has a value. Pick someone in the second picker: the label turns to the full text colour, with its avatar; clear it and it's muted again. The last row is a table-like row: a ghost Status with a value, a ghost Assignee left empty, and a ghost FusionDatePicker with no date, to compare the placeholders side by side."}}},render:()=>({components:{FusionAutocomplete:t,FusionDatePicker:S},setup(){const e=n(null),o=n(w[0]),p=n(null),a=n([]),b=n(s[0]),f=n(null),l=n(null);return{empty:e,picked:o,plain:p,many:a,status:b,assignee:f,due:l,avatarOptions:w,baseOptions:s}},template:`
      <div style="display:flex;flex-direction:column;gap:16px;max-width:520px">
        <div style="display:flex;gap:12px;align-items:center"><span style="width:200px;font-size:13px">1. Ghost, empty</span>
          <FusionAutocomplete v-model="empty" ghost size="sm" placeholder="Unassigned" :options="avatarOptions" /></div>
        <div style="display:flex;gap:12px;align-items:center"><span style="width:200px;font-size:13px">2. Ghost, with a value</span>
          <FusionAutocomplete v-model="picked" ghost size="sm" placeholder="Unassigned" :options="avatarOptions" />
          <button type="button" style="font-size:12px" @click="picked = null">Clear</button></div>
        <div style="display:flex;gap:12px;align-items:center"><span style="width:200px;font-size:13px">3. Button, default "Select..."</span>
          <FusionAutocomplete v-model="plain" size="sm" :options="baseOptions" /></div>
        <div style="display:flex;gap:12px;align-items:center"><span style="width:200px;font-size:13px">4. Multi-select, no tags</span>
          <FusionAutocomplete v-model="many" multiple size="sm" placeholder="Add people" :options="avatarOptions" /></div>
        <div style="display:flex;gap:4px;align-items:center;border-top:1px solid var(--fu-line);border-bottom:1px solid var(--fu-line);padding:6px 0">
          <span style="width:120px;font-size:13px">5. A table row</span>
          <FusionAutocomplete v-model="status" ghost size="sm" :options="baseOptions" />
          <FusionAutocomplete v-model="assignee" ghost size="sm" placeholder="Unassigned" :options="avatarOptions" />
          <FusionDatePicker v-model="due" ghost />
        </div>
      </div>
    `})};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    options: baseOptions,
    placeholder: "Select an option",
    searchPlaceholder: "Search...",
    noResultsText: "No results found",
    size: "sm"
  },
  render: args => ({
    components: {
      FusionAutocomplete
    },
    setup() {
      const model = ref(null);
      return {
        args,
        model
      };
    },
    template: \`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2">Selected: {{ model }}</p>
    \`
  })
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    options: avatarOptions,
    placeholder: "Select a teammate",
    searchPlaceholder: "Search people...",
    size: "lg"
  },
  render: args => ({
    components: {
      FusionAutocomplete
    },
    setup() {
      const model = ref<Option | null>(null);
      return {
        args,
        model
      };
    },
    template: \`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2">Selected: {{ model?.label }}</p>
    \`
  })
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    options: baseOptions,
    multiple: true,
    placeholder: "Add collaborators or regions",
    searchPlaceholder: "Search to add...",
    size: "sm"
  },
  render: args => ({
    components: {
      FusionAutocomplete
    },
    setup() {
      const model = ref<Option[]>([]);
      return {
        args,
        model
      };
    },
    template: \`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2">Selected: {{ model.map(i => i.label).join(', ') }}</p>
    \`
  })
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    async: true,
    placeholder: "Search users",
    searchPlaceholder: "Type to search...",
    minSearchLength: 2,
    size: "md"
  },
  render: args => ({
    components: {
      FusionAutocomplete
    },
    setup() {
      const model = ref(null);
      const options = ref<Option[]>([]);
      const loading = ref(false);
      async function search(query: string) {
        loading.value = true;

        // Mock async request
        await new Promise(r => setTimeout(r, 600));
        options.value = baseOptions.filter(o => o.label.toLowerCase().includes(query.toLowerCase()));
        loading.value = false;
      }
      return {
        args,
        model,
        options,
        loading,
        search
      };
    },
    template: \`
      <FusionAutocomplete
        v-bind="args"
        v-model="model"
        :options="options"
        :loading="loading"
        @search="search"
      />
      <p class="mt-2">Selected: {{ model }}</p>
    \`
  })
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    options: baseOptions,
    placeholder: "Select an option",
    label: "Assigned user",
    error: "This field is required",
    size: "md"
  },
  render: args => ({
    components: {
      FusionAutocomplete
    },
    setup() {
      const model = ref(null);
      return {
        args,
        model
      };
    },
    template: \`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2">Selected: {{ model }}</p>
    \`
  })
}`,...h.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      label: "Jane Cooper",
      value: "jane",
      type: "image",
      imageUrl: "https://picsum.photos/seed/jane/40/40",
      email: "jane.cooper@acme.com"
    }, {
      label: "Wade Warren",
      value: "wade",
      type: "image",
      imageUrl: "https://picsum.photos/seed/wade/40/40",
      email: "wade.warren@acme.com"
    }, {
      label: "Esther Howard",
      value: "esther",
      type: "image",
      email: "esther.howard@acme.com"
    }, {
      label: "Cameron Williamson",
      value: "cam",
      type: "image",
      email: "cam.williamson@acme.com"
    }, {
      label: "Brooklyn Simmons",
      value: "brook",
      type: "image",
      imageUrl: "https://picsum.photos/seed/brook/40/40",
      email: "brooklyn.simmons@acme.com"
    }],
    placeholder: "Select a contact",
    searchPlaceholder: "Search contacts...",
    size: "md",
    meta: "email"
  },
  render: args => ({
    components: {
      FusionAutocomplete
    },
    setup() {
      const model = ref<Option | null>(null);
      return {
        args,
        model
      };
    },
    template: \`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2" v-if="model">Selected: {{ model.label }} — {{ model.email }}</p>
    \`
  })
}`,...g.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    groups: peopleTeamsGroups,
    placeholder: "Assign to...",
    searchPlaceholder: "Search people or teams...",
    label: "Assignee",
    size: "md"
  },
  render: args => ({
    components: {
      FusionAutocomplete
    },
    setup() {
      const model = ref<Option | null>(null);
      return {
        args,
        model
      };
    },
    template: \`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2" v-if="model">Selected: {{ model.label }} (from "{{ model.groupKey }}" group)</p>
    \`
  })
}`,...v.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    groups: peopleTeamsGroups,
    multiple: true,
    placeholder: "Add people or teams",
    searchPlaceholder: "Search to add...",
    size: "sm"
  },
  render: args => ({
    components: {
      FusionAutocomplete
    },
    setup() {
      const model = ref<Option[]>([]);
      return {
        args,
        model
      };
    },
    template: \`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2">
        Selected: {{ model.map(i => \\\`\\\${i.label} (\\\${i.groupKey})\\\`).join(', ') }}
      </p>
    \`
  })
}`,...y.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "\`required\` adds the red \`*\` after the label, matching FusionTextInput, and sets \`aria-required\` on the trigger. It's visual only: no validation."
      }
    }
  },
  render: () => ({
    components: {
      FusionAutocomplete
    },
    setup() {
      const pipeline = ref(null);
      const people = ref([]);
      return {
        pipeline,
        people,
        baseOptions
      };
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 16px; max-width: 320px">
        <FusionAutocomplete v-model="pipeline" :options="baseOptions" label="Pipeline" required size="sm" />
        <FusionAutocomplete v-model="people" :options="baseOptions" label="Team members" required multiple size="md" />
        <FusionAutocomplete v-model="pipeline" :options="baseOptions" label="Stage (input variant)" required variant="input" size="sm" />
      </div>
    \`
  })
}`,...r.parameters?.docs?.source},description:{story:`Required: a red * after the label (same as FusionTextInput) and aria-required on the trigger.
Visual only: validation stays in your form.`,...r.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Placeholder: single and multiple",
  parameters: {
    docs: {
      description: {
        story: "An empty picker shows its placeholder muted, so it doesn't look as if it has a value. Pick someone in the second picker: the label turns to the full text colour, with its avatar; clear it and it's muted again. The last row is a table-like row: a ghost Status with a value, a ghost Assignee left empty, and a ghost FusionDatePicker with no date, to compare the placeholders side by side."
      }
    }
  },
  render: () => ({
    components: {
      FusionAutocomplete,
      FusionDatePicker
    },
    setup() {
      const empty = ref(null);
      const picked = ref<any>(avatarOptions[0]);
      const plain = ref(null);
      const many = ref([]);
      const status = ref<any>(baseOptions[0]);
      const assignee = ref(null);
      const due = ref(null);
      return {
        empty,
        picked,
        plain,
        many,
        status,
        assignee,
        due,
        avatarOptions,
        baseOptions
      };
    },
    template: \`
      <div style="display:flex;flex-direction:column;gap:16px;max-width:520px">
        <div style="display:flex;gap:12px;align-items:center"><span style="width:200px;font-size:13px">1. Ghost, empty</span>
          <FusionAutocomplete v-model="empty" ghost size="sm" placeholder="Unassigned" :options="avatarOptions" /></div>
        <div style="display:flex;gap:12px;align-items:center"><span style="width:200px;font-size:13px">2. Ghost, with a value</span>
          <FusionAutocomplete v-model="picked" ghost size="sm" placeholder="Unassigned" :options="avatarOptions" />
          <button type="button" style="font-size:12px" @click="picked = null">Clear</button></div>
        <div style="display:flex;gap:12px;align-items:center"><span style="width:200px;font-size:13px">3. Button, default "Select..."</span>
          <FusionAutocomplete v-model="plain" size="sm" :options="baseOptions" /></div>
        <div style="display:flex;gap:12px;align-items:center"><span style="width:200px;font-size:13px">4. Multi-select, no tags</span>
          <FusionAutocomplete v-model="many" multiple size="sm" placeholder="Add people" :options="avatarOptions" /></div>
        <div style="display:flex;gap:4px;align-items:center;border-top:1px solid var(--fu-line);border-bottom:1px solid var(--fu-line);padding:6px 0">
          <span style="width:120px;font-size:13px">5. A table row</span>
          <FusionAutocomplete v-model="status" ghost size="sm" :options="baseOptions" />
          <FusionAutocomplete v-model="assignee" ghost size="sm" placeholder="Unassigned" :options="avatarOptions" />
          <FusionDatePicker v-model="due" ghost />
        </div>
      </div>
    \`
  })
}`,...i.parameters?.docs?.source},description:{story:`Placeholders look like placeholders: muted (--fu-color-text-secondary), in single and multi-select,
and the same grey as FusionDatePicker's ghost "Set date". A chosen value is in the full text colour.`,...i.parameters?.docs?.description}}};const K=["Default","WithAvatars","MultipleSelect","AsyncSearch","WithError","WithMeta","GroupedOptions","GroupedMultipleSelect","Required","PlaceholderSingleAndMultiple"];export{u as AsyncSearch,m as Default,y as GroupedMultipleSelect,v as GroupedOptions,d as MultipleSelect,i as PlaceholderSingleAndMultiple,r as Required,c as WithAvatars,h as WithError,g as WithMeta,K as __namedExportsOrder,$ as default};
