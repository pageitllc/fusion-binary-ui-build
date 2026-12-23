import{d as t,e as C,r as n,f as U}from"./iframe-CyvmX4AN.js";import{U as W}from"./user-Bv8TQC3b.js";import{B as j,M}from"./map-pin-dOwNNn4j.js";import"./preload-helper-Ct5FWWRu.js";const N={title:"Fusion/Forms/Text/FusionAutocomplete",component:t,tags:["autodocs"],parameters:{docs:{description:{component:`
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

## Long lists (async)

With \`async\`, the list often holds only the first matches. Pass \`total\` (how many match in all) and, when it's more than the options shown, a line says **Showing 20 of 340. Type to search for more.**

- \`moreHint\`: \`end\` (after the last option, seen by scrolling), \`pinned\` (always in view under the list) or \`none\`.
- \`moreText\`: your own words or a translation; \`{shown}\` and \`{total}\` are filled in, with thousands separators.
- \`shown\`: how many options are real records, when the list also holds an extra like "All companies". By default every option counts; with \`groups\`, all groups are added up.

While \`loading\` with no options, \`loadingText\` ("Searching…") shows instead of "No results found". Options already on screen stay while loading.

## \`#no-results\` slot

Replaces \`noResultsText\` when nothing matches, for example to offer **+ Create "Zebra Paints"**. Slot props: \`query\` (the trimmed search text) and \`close()\` (closes the menu and clears the search). It isn't shown while \`loading\`.

\`\`\`vue
<FusionAutocomplete async :options="options" :total="total" :loading="loading" @search="onSearch">
  <template #no-results="{ query, close }">
    <FusionButton size="sm" :text="\`+ Create “\${query}”\`" @click="create(query); close()" />
  </template>
</FusionAutocomplete>
\`\`\`
        `}}},argTypes:{total:{control:"number",description:'Async only: how many records match in all. More than the options shown: the "Showing 20 of 340" line appears.'},shown:{control:"number",description:"How many options are real records (default: every option)."},moreHint:{control:"select",options:["end","pinned","none"],description:'Where the "Showing 20 of 340" line goes.'},moreText:{control:"text",description:"Its text; {shown} and {total} are filled in."},loading:{control:"boolean"},loadingText:{control:"text",description:"Shown instead of noResultsText while loading with no options."}}},l=[{label:"John Doe",value:"john",type:"icon",icon:W},{label:"Jane Smith",value:"jane",type:"icon",icon:W},{label:"Marketing Team",value:"marketing",type:"icon",icon:j},{label:"London Region",value:"london",type:"image"},{label:"New York Region",value:"ny",type:"icon",icon:M}],P=[{label:"Jane Cooper",value:"jane",type:"image",imageUrl:"https://picsum.photos/seed/jane/40/40"},{label:"Wade Warren",value:"wade",type:"image",imageUrl:"https://picsum.photos/seed/wade/40/40"},{label:"Esther Howard",value:"esther",type:"image"},{label:"Cameron Williamson",value:"cam",type:"image"},{label:"Brooklyn Simmons",value:"brook",type:"image",imageUrl:"https://picsum.photos/seed/brook/40/40"},{label:"Leslie Alexander",value:"leslie",type:"image"},{label:"Jenny Wilson",value:"jenny",type:"image",imageUrl:"https://picsum.photos/seed/jenny/40/40"},{label:"Guy Hawkins",value:"guy",type:"image"}],q=[{key:"people",label:"People",options:[{label:"Jane Cooper",value:"jane",type:"image",imageUrl:"https://picsum.photos/seed/jane/40/40"},{label:"Wade Warren",value:"wade",type:"image",imageUrl:"https://picsum.photos/seed/wade/40/40"},{label:"Esther Howard",value:"esther",type:"image"}]},{key:"teams",label:"Teams",options:[{label:"Marketing",value:"marketing",type:"image"},{label:"Jane's Team",value:"jane",type:"image"},{label:"London Region",value:"london",type:"image"}]}],w={args:{options:l,placeholder:"Select an option",searchPlaceholder:"Search...",noResultsText:"No results found",size:"sm"},render:o=>({components:{FusionAutocomplete:t},setup(){const e=n(null);return{args:o,model:e}},template:`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2">Selected: {{ model }}</p>
    `})},x={args:{options:P,placeholder:"Select a teammate",searchPlaceholder:"Search people...",size:"lg"},render:o=>({components:{FusionAutocomplete:t},setup(){const e=n(null);return{args:o,model:e}},template:`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2">Selected: {{ model?.label }}</p>
    `})},S={args:{options:l,multiple:!0,placeholder:"Add collaborators or regions",searchPlaceholder:"Search to add...",size:"sm"},render:o=>({components:{FusionAutocomplete:t},setup(){const e=n([]);return{args:o,model:e}},template:`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2">Selected: {{ model.map(i => i.label).join(', ') }}</p>
    `})},A={args:{async:!0,placeholder:"Search users",searchPlaceholder:"Type to search...",minSearchLength:2,size:"md"},render:o=>({components:{FusionAutocomplete:t},setup(){const e=n(null),s=n([]),a=n(!1);async function i(p){a.value=!0,await new Promise(r=>setTimeout(r,600)),s.value=l.filter(r=>r.label.toLowerCase().includes(p.toLowerCase())),a.value=!1}return{args:o,model:e,options:s,loading:a,search:i}},template:`
      <FusionAutocomplete
        v-bind="args"
        v-model="model"
        :options="options"
        :loading="loading"
        @search="search"
      />
      <p class="mt-2">Selected: {{ model }}</p>
    `})},F={args:{options:l,placeholder:"Select an option",label:"Assigned user",error:"This field is required",size:"md"},render:o=>({components:{FusionAutocomplete:t},setup(){const e=n(null);return{args:o,model:e}},template:`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2">Selected: {{ model }}</p>
    `})},k={args:{options:[{label:"Jane Cooper",value:"jane",type:"image",imageUrl:"https://picsum.photos/seed/jane/40/40",email:"jane.cooper@acme.com"},{label:"Wade Warren",value:"wade",type:"image",imageUrl:"https://picsum.photos/seed/wade/40/40",email:"wade.warren@acme.com"},{label:"Esther Howard",value:"esther",type:"image",email:"esther.howard@acme.com"},{label:"Cameron Williamson",value:"cam",type:"image",email:"cam.williamson@acme.com"},{label:"Brooklyn Simmons",value:"brook",type:"image",imageUrl:"https://picsum.photos/seed/brook/40/40",email:"brooklyn.simmons@acme.com"}],placeholder:"Select a contact",searchPlaceholder:"Search contacts...",size:"md",meta:"email"},render:o=>({components:{FusionAutocomplete:t},setup(){const e=n(null);return{args:o,model:e}},template:`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2" v-if="model">Selected: {{ model.label }} — {{ model.email }}</p>
    `})},T={args:{groups:q,placeholder:"Assign to...",searchPlaceholder:"Search people or teams...",label:"Assignee",size:"md"},render:o=>({components:{FusionAutocomplete:t},setup(){const e=n(null);return{args:o,model:e}},template:`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2" v-if="model">Selected: {{ model.label }} (from "{{ model.groupKey }}" group)</p>
    `})},z={args:{groups:q,multiple:!0,placeholder:"Add people or teams",searchPlaceholder:"Search to add...",size:"sm"},render:o=>({components:{FusionAutocomplete:t},setup(){const e=n([]);return{args:o,model:e}},template:`
      <FusionAutocomplete v-bind="args" v-model="model" />
      <p class="mt-2">
        Selected: {{ model.map(i => \`\${i.label} (\${i.groupKey})\`).join(', ') }}
      </p>
    `})},c={parameters:{docs:{description:{story:"`required` adds the red `*` after the label, matching FusionTextInput, and sets `aria-required` on the trigger. It's visual only: no validation."}}},render:()=>({components:{FusionAutocomplete:t},setup(){const o=n(null),e=n([]);return{pipeline:o,people:e,baseOptions:l}},template:`
      <div style="display: flex; flex-direction: column; gap: 16px; max-width: 320px">
        <FusionAutocomplete v-model="pipeline" :options="baseOptions" label="Pipeline" required size="sm" />
        <FusionAutocomplete v-model="people" :options="baseOptions" label="Team members" required multiple size="md" />
        <FusionAutocomplete v-model="pipeline" :options="baseOptions" label="Stage (input variant)" required variant="input" size="sm" />
      </div>
    `})},d={name:"Placeholder: single and multiple",parameters:{docs:{description:{story:"An empty picker shows its placeholder muted, so it doesn't look as if it has a value. Pick someone in the second picker: the label turns to the full text colour, with its avatar; clear it and it's muted again. The last row is a table-like row: a ghost Status with a value, a ghost Assignee left empty, and a ghost FusionDatePicker with no date, to compare the placeholders side by side."}}},render:()=>({components:{FusionAutocomplete:t,FusionDatePicker:C},setup(){const o=n(null),e=n(P[0]),s=n(null),a=n([]),i=n(l[0]),p=n(null),r=n(null);return{empty:o,picked:e,plain:s,many:a,status:i,assignee:p,due:r,avatarOptions:P,baseOptions:l}},template:`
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
    `})},O=Array.from({length:340},(o,e)=>({label:`Company ${String(e+1).padStart(3,"0")}`,value:e+1,type:"image",imageUrl:""}));function H(){const o=n(O.slice(0,20)),e=n(O.length),s=n(!1);let a;function i(p){s.value=!0,clearTimeout(a),a=setTimeout(()=>{const r=O.filter(L=>L.label.toLowerCase().includes(p.trim().toLowerCase()));o.value=r.slice(0,20),e.value=r.length,s.value=!1},400)}return{options:o,total:e,loading:s,onSearch:i}}const f={label:"Company",options:[],async:!0,minSearchLength:0,searchPlaceholder:"Search 340 companies…"},b=(o="")=>e=>({components:{FusionAutocomplete:t,FusionButton:U},setup(){const s=n(null),a=n("");return{args:e,selected:s,created:a,...H()}},template:`
    <div style="width: 320px">
      <FusionAutocomplete
        v-bind="args"
        v-model="selected"
        :options="options"
        :total="total"
        :loading="loading"
        @search="onSearch"
      >${o}</FusionAutocomplete>
      <p v-if="created">Open the create form with "{{ created }}"</p>
    </div>
  `}),m={args:f,render:b()},u={args:{...f,moreHint:"pinned"},render:b()},h={args:{...f,moreHint:"none"},render:b()},g={args:{...f,moreHint:"pinned",moreText:"{shown} kati ya {total}. Andika kutafuta zaidi."},render:b()},y={args:f,render:b(`
    <template #no-results="{ query, close }">
      <div style="display: flex; flex-direction: column; align-items: center; gap: 8px">
        <span>No company called “{{ query }}”</span>
        <FusionButton size="sm" variant="solid" :text="'+ Create “' + query + '”'" @click="created = query; close()" />
      </div>
    </template>
  `)},v={args:{label:"Company",options:[],async:!0,loading:!0}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source},description:{story:`Required: a red * after the label (same as FusionTextInput) and aria-required on the trigger.
Visual only: validation stays in your form.`,...c.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source},description:{story:`Placeholders look like placeholders: muted (--fu-color-text-secondary), in single and multi-select,
and the same grey as FusionDatePicker's ghost "Set date". A chosen value is in the full text colour.`,...d.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: longListArgs,
  render: longListStory()
}`,...m.parameters?.docs?.source},description:{story:"`total` is more than the options shown: the line appears after the last one. Scroll down to see it.",...m.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    ...longListArgs,
    moreHint: "pinned"
  },
  render: longListStory()
}`,...u.parameters?.docs?.source},description:{story:'`moreHint="pinned"`: the line stays in view under the list.',...u.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    ...longListArgs,
    moreHint: "none"
  },
  render: longListStory()
}`,...h.parameters?.docs?.source},description:{story:'`moreHint="none"`: no line, whatever the total.',...h.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...longListArgs,
    moreHint: "pinned",
    moreText: "{shown} kati ya {total}. Andika kutafuta zaidi."
  },
  render: longListStory()
}`,...g.parameters?.docs?.source},description:{story:"`moreText`: your own words, or a translation.",...g.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: longListArgs,
  render: longListStory(\`
    <template #no-results="{ query, close }">
      <div style="display: flex; flex-direction: column; align-items: center; gap: 8px">
        <span>No company called “{{ query }}”</span>
        <FusionButton size="sm" variant="solid" :text="'+ Create “' + query + '”'" @click="created = query; close()" />
      </div>
    </template>
  \`)
}`,...y.parameters?.docs?.source},description:{story:'`no-results` slot: search for "Zebra", then create it from the button.',...y.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Company",
    options: [],
    async: true,
    loading: true
  }
}`,...v.parameters?.docs?.source},description:{story:'`loading` with no options: `loadingText` instead of "No results found".',...v.parameters?.docs?.description}}};const R=["Default","WithAvatars","MultipleSelect","AsyncSearch","WithError","WithMeta","GroupedOptions","GroupedMultipleSelect","Required","PlaceholderSingleAndMultiple","WithTotal","WithTotalPinned","WithTotalHidden","WithTotalCustomText","NoResultsWithCreate","LoadingWithNoOptions"];export{A as AsyncSearch,w as Default,z as GroupedMultipleSelect,T as GroupedOptions,v as LoadingWithNoOptions,S as MultipleSelect,y as NoResultsWithCreate,d as PlaceholderSingleAndMultiple,c as Required,x as WithAvatars,F as WithError,k as WithMeta,m as WithTotal,g as WithTotalCustomText,h as WithTotalHidden,u as WithTotalPinned,R as __namedExportsOrder,N as default};
