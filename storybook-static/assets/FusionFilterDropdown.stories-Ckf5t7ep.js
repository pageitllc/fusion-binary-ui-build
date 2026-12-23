import{f as d,a3 as l,d as g,r as u}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const F={title:"Fusion/Menus/FusionFilterDropdown",component:l,tags:["autodocs"],parameters:{docs:{description:{component:`
The **FusionFilterDropdown** component provides a structured, teleported dropdown panel designed specifically for **filters and contextual controls**.

Unlike a simple menu, it introduces an explicit layout model — **Header → Body → Footer** — making it ideal for cases where users need to review or adjust criteria before applying changes.

This component is intentionally opinionated to promote clarity, consistency, and deliberate user actions.

---

### Features
- Works with **any trigger element** (button, icon, chip, etc.)
- Optional **header** with title and close button
- Fully custom **content slot** for filter UI or descriptive text
- Built-in **Apply / Cancel** actions (footer override supported)
- Explicit width control via props
- Teleported to \`body\` to avoid z-index and overflow issues
- Auto-closes on outside click
- Supports alignment: \`left\`, \`center\`, or \`right\`

---

### Props

| Prop | Type | Default | Description |
|------|------|----------|-------------|
| \`title\` | \`string\` | \`""\` | Optional header title |
| \`align\` | \`"left" \\| "center" \\| "right"\` | \`"left"\` | Dropdown alignment |
| \`width\` | \`number \\| string\` | \`280\` | Fixed dropdown width |
| \`maxWidth\` | \`number \\| string\` | \`360\` | Maximum dropdown width |
| \`payload\` | \`unknown\` | — | Data emitted when Apply is clicked |
| \`isOpen\` | \`boolean\` | — | (optional) External open state |

---

### Events

| Event | Payload | Description |
|------|--------|-------------|
| \`@apply\` | \`payload\` | Fired when Apply is clicked |
| \`@cancel\` | — | Fired when Cancel is clicked |
| \`@open\` | — | Dropdown opened |
| \`@close\` | — | Dropdown closed |
| \`@update:isOpen\` | \`boolean\` | Sync open state |

---

### Slots

| Slot | Description |
|------|--------------|
| \`trigger\` | Element that opens the dropdown |
| \`content\` | Main body content (filters, text, controls) |
| \`footer\` | (optional) Override default Apply / Cancel actions |

---

### Example Usage

\`\`\`vue
<script setup lang="ts">
import { ref } from "vue";
import FusionFilterDropdown from "@/components/filterDropdown/FusionFilterDropdown.vue";
import FusionButton from "@/components/button/FusionButton.vue";

const filters = ref({
  status: "active",
  owner: "me",
});

function applyFilters(payload: unknown) {
  console.log("Applied filters:", payload);
}
<\/script>

<template>
  <FusionFilterDropdown
    title="Filter content"
    :width="260"
    align="right"
    :payload="filters"
    @apply="applyFilters"
  >
    <template #trigger>
      <FusionButton text="Filters" />
    </template>

    <template #content>
      <div style="display:grid; gap:8px;">
        <strong>Status</strong>
        <span>Active</span>

        <strong>Owner</strong>
        <span>Assigned to me</span>
      </div>
    </template>
  </FusionFilterDropdown>
</template>
\`\`\`

---

### When to use this component

Use **FusionFilterDropdown** when:
- Filters should not apply immediately
- Users need explicit confirmation (Apply / Cancel)
- You want consistent filter structure across dashboards or tables

For simple action lists, use **DropdownMenu** instead.
        `}}}},a={name:"Align Left",render:()=>({components:{FusionFilterDropdown:l,FusionButton:d},setup(){const o={alignment:"left"};function n(t){alert(`Apply
${JSON.stringify(t,null,2)}`)}function e(){alert("Cancel")}return{payload:o,onApply:n,onCancel:e}},template:`
      <div style="padding:4rem; display:flex; justify-content:center;">
        <FusionFilterDropdown
          title="Left aligned filter"
          :width="260"
          align="left"
          :payload="payload"
          @apply="onApply"
          @cancel="onCancel"
        >
          <template #trigger>
            <FusionButton text="Filter (Left)" />
          </template>

          <template #content>
            <p>This dropdown is aligned to the left of the trigger.</p>
          </template>
        </FusionFilterDropdown>
      </div>
    `})},r={name:"Align Center",render:()=>({components:{FusionFilterDropdown:l,FusionButton:d},setup(){const o={alignment:"center"};function n(t){alert(`Apply
${JSON.stringify(t,null,2)}`)}function e(){alert("Cancel")}return{payload:o,onApply:n,onCancel:e}},template:`
      <div style="padding:4rem; display:flex; justify-content:center;">
        <FusionFilterDropdown
          title="Center aligned filter"
          :width="260"
          align="center"
          :payload="payload"
          @apply="onApply"
          @cancel="onCancel"
        >
          <template #trigger>
            <FusionButton text="Filter (Center)" />
          </template>

          <template #content>
            <p>This dropdown is centered relative to the trigger.</p>
          </template>
        </FusionFilterDropdown>
      </div>
    `})},s={name:"Align Right",render:()=>({components:{FusionFilterDropdown:l,FusionButton:d},setup(){const o={alignment:"right"};function n(t){alert(`Apply
${JSON.stringify(t,null,2)}`)}function e(){alert("Cancel")}return{payload:o,onApply:n,onCancel:e}},template:`
      <div style="padding:4rem; display:flex; justify-content:center;">
        <FusionFilterDropdown
          title="Right aligned filter"
          :width="260"
          align="right"
          :payload="payload"
          @apply="onApply"
          @cancel="onCancel"
        >
          <template #trigger>
            <FusionButton text="Filter (Right)" />
          </template>

          <template #content>
            <p>This dropdown is aligned to the right edge of the trigger.</p>
          </template>
        </FusionFilterDropdown>
      </div>
    `})},p={render:()=>({components:{FusionFilterDropdown:l,FusionButton:d,FusionAutocomplete:g},setup(){const o=u({user:null}),n=u(!1),e=[{id:1,label:"John Doe"},{id:2,label:"Jane Smith"},{id:3,label:"Michael Brown"},{id:4,label:"Emily Davis"},{id:5,label:"Daniel Wilson"},{id:6,label:"Sophia Taylor"},{id:7,label:"James Anderson"},{id:8,label:"Olivia Martinez"}],t=u([...e]);async function m(i){n.value=!0,await new Promise(c=>setTimeout(c,400)),i?t.value=e.filter(c=>c.label.toLowerCase().includes(i.toLowerCase())):t.value=[...e],n.value=!1}return{payload:o,options:t,loading:n,searchUsers:m,onApply:i=>{alert(JSON.stringify(i,null,2))}}},template:`
      <div style="padding:4rem; display:flex; justify-content:center;">
        <FusionFilterDropdown
          title="Filter with Autocomplete"
          :width="320"
          align="right"
          :payload="payload"
          @apply="onApply"
        >
          <template #trigger>
            <FusionButton text="Filter (Autocomplete)" />
          </template>

          <template #content>
            <div style="display:flex; flex-direction:column; gap:12px;">
              <strong>Assign User</strong>

              <div data-fu-ignore-close>
                <FusionAutocomplete
                  async
                  searchable
                  :options="options"
                  :loading="loading"
                  placeholder="Search users"
                  searchPlaceholder="Type to search..."
                  @search="searchUsers"
                />
              </div>
            </div>
          </template>
        </FusionFilterDropdown>
      </div>
    `})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "Align Left",
  render: () => ({
    components: {
      FusionFilterDropdown,
      FusionButton
    },
    setup() {
      const payload = {
        alignment: "left"
      };
      function onApply(payload: unknown) {
        alert(\`Apply\\n\${JSON.stringify(payload, null, 2)}\`);
      }
      function onCancel() {
        alert("Cancel");
      }
      return {
        payload,
        onApply,
        onCancel
      };
    },
    template: \`
      <div style="padding:4rem; display:flex; justify-content:center;">
        <FusionFilterDropdown
          title="Left aligned filter"
          :width="260"
          align="left"
          :payload="payload"
          @apply="onApply"
          @cancel="onCancel"
        >
          <template #trigger>
            <FusionButton text="Filter (Left)" />
          </template>

          <template #content>
            <p>This dropdown is aligned to the left of the trigger.</p>
          </template>
        </FusionFilterDropdown>
      </div>
    \`
  })
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "Align Center",
  render: () => ({
    components: {
      FusionFilterDropdown,
      FusionButton
    },
    setup() {
      const payload = {
        alignment: "center"
      };
      function onApply(payload: unknown) {
        alert(\`Apply\\n\${JSON.stringify(payload, null, 2)}\`);
      }
      function onCancel() {
        alert("Cancel");
      }
      return {
        payload,
        onApply,
        onCancel
      };
    },
    template: \`
      <div style="padding:4rem; display:flex; justify-content:center;">
        <FusionFilterDropdown
          title="Center aligned filter"
          :width="260"
          align="center"
          :payload="payload"
          @apply="onApply"
          @cancel="onCancel"
        >
          <template #trigger>
            <FusionButton text="Filter (Center)" />
          </template>

          <template #content>
            <p>This dropdown is centered relative to the trigger.</p>
          </template>
        </FusionFilterDropdown>
      </div>
    \`
  })
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Align Right",
  render: () => ({
    components: {
      FusionFilterDropdown,
      FusionButton
    },
    setup() {
      const payload = {
        alignment: "right"
      };
      function onApply(payload: unknown) {
        alert(\`Apply\\n\${JSON.stringify(payload, null, 2)}\`);
      }
      function onCancel() {
        alert("Cancel");
      }
      return {
        payload,
        onApply,
        onCancel
      };
    },
    template: \`
      <div style="padding:4rem; display:flex; justify-content:center;">
        <FusionFilterDropdown
          title="Right aligned filter"
          :width="260"
          align="right"
          :payload="payload"
          @apply="onApply"
          @cancel="onCancel"
        >
          <template #trigger>
            <FusionButton text="Filter (Right)" />
          </template>

          <template #content>
            <p>This dropdown is aligned to the right edge of the trigger.</p>
          </template>
        </FusionFilterDropdown>
      </div>
    \`
  })
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionFilterDropdown,
      FusionButton,
      FusionAutocomplete
    },
    setup() {
      const payload = ref({
        user: null
      });
      const loading = ref(false);
      const allUsers = [{
        id: 1,
        label: "John Doe"
      }, {
        id: 2,
        label: "Jane Smith"
      }, {
        id: 3,
        label: "Michael Brown"
      }, {
        id: 4,
        label: "Emily Davis"
      }, {
        id: 5,
        label: "Daniel Wilson"
      }, {
        id: 6,
        label: "Sophia Taylor"
      }, {
        id: 7,
        label: "James Anderson"
      }, {
        id: 8,
        label: "Olivia Martinez"
      }];
      const options = ref([...allUsers]);
      async function searchUsers(query: string) {
        loading.value = true;
        await new Promise(resolve => setTimeout(resolve, 400));
        if (!query) {
          options.value = [...allUsers];
        } else {
          options.value = allUsers.filter(u => u.label.toLowerCase().includes(query.toLowerCase()));
        }
        loading.value = false;
      }
      const onApply = (payload: unknown) => {
        alert(JSON.stringify(payload, null, 2));
      };
      return {
        payload,
        options,
        loading,
        searchUsers,
        onApply
      };
    },
    template: \`
      <div style="padding:4rem; display:flex; justify-content:center;">
        <FusionFilterDropdown
          title="Filter with Autocomplete"
          :width="320"
          align="right"
          :payload="payload"
          @apply="onApply"
        >
          <template #trigger>
            <FusionButton text="Filter (Autocomplete)" />
          </template>

          <template #content>
            <div style="display:flex; flex-direction:column; gap:12px;">
              <strong>Assign User</strong>

              <div data-fu-ignore-close>
                <FusionAutocomplete
                  async
                  searchable
                  :options="options"
                  :loading="loading"
                  placeholder="Search users"
                  searchPlaceholder="Type to search..."
                  @search="searchUsers"
                />
              </div>
            </div>
          </template>
        </FusionFilterDropdown>
      </div>
    \`
  })
}`,...p.parameters?.docs?.source}}};const w=["AlignLeft","AlignCenter","AlignRight","WithAutocomplete"];export{r as AlignCenter,a as AlignLeft,s as AlignRight,p as WithAutocomplete,w as __namedExportsOrder,F as default};
