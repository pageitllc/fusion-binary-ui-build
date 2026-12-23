import{aq as d,r}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const c={title:"Fusion/Layout/FuPanel",component:d,tags:["autodocs"],parameters:{docs:{description:{component:`
The \`FuPanel\` component is a flexible layout container used to group related content
inside dashboards, admin views, and internal tools.

It provides:

- A header with an optional **title**
- A right-aligned **actions slot**
- A scroll-safe body area for lists, tables, and dynamic content
- A configurable **flex-basis** via the \`basis\` prop
- A **loading** prop that shows a skeleton state for both the title and body

The panel is designed to work correctly inside complex flex layouts and ensures
internal scrolling without breaking parent containers.

#### Example usage
\`\`\`vue
<template>
  <div style="display: flex; gap: 24px; height: 420px;">
    <FuPanel title="Needs Attention" :basis="320" :loading="isLoading">
      <template #actions>
        <FusionActionButton
          :icon="Filter"
          variant="subtle"
          size="md"
          tooltip="Filter results"
          @click="onFilterClick"
        />
      </template>

      <IssueList />
    </FuPanel>

    <FuPanel title="Recent Activity" basis="360px" :loading="isLoading">
      <ActivityFeed />
    </FuPanel>
  </div>
</template>
\`\`\`
        `}}},argTypes:{title:{control:"text",description:"Panel title displayed in the header"},basis:{control:"text",description:"Flex-basis for the panel (number = px, or any valid CSS size e.g. '320px', '30%')"},loading:{control:"boolean",description:"Shows skeleton state for title and body content"}}},l=e=>({components:{FuPanel:d},setup(){return{args:e}},template:`
    <div style="height: 420px; display: flex; background: #f9fafb; padding: 24px;">
      <FuPanel v-bind="args">
        <template #actions>
          <button style="background:none;border:0;cursor:pointer">⋮</button>
        </template>
        <div>
          <div v-for="i in 20" :key="i" style="padding: 12px 0; border-bottom: 1px solid #eee">
            Item {{ i }}
          </div>
        </div>
      </FuPanel>
    </div>
  `}),n=l.bind({});n.args={title:"Needs Attention",basis:300,loading:!1};const t=l.bind({});t.args={title:"Wider Panel",basis:380,loading:!1};const i=e=>({components:{FuPanel:d},setup(){return{args:e}},template:`
    <div style="height: 420px; display: flex; background: #f9fafb; padding: 24px;">
      <FuPanel v-bind="args">
        <p>This panel has no header actions.</p>
      </FuPanel>
    </div>
  `});i.args={title:"Activity",basis:300,loading:!1};const a=l.bind({});a.args={title:"Needs Attention",basis:300,loading:!0};const s=()=>({components:{FuPanel:d},setup(){const e=r(!0);return setTimeout(()=>e.value=!1,2e3),{isLoading:e}},template:`
    <div style="height: 420px; display: flex; gap: 24px; background: #f9fafb; padding: 24px;">
      <FuPanel title="Needs Attention" :basis="320" :loading="isLoading">
        <div>
          <div v-for="i in 8" :key="i" style="padding: 12px 0; border-bottom: 1px solid #eee">
            Issue {{ i }}
          </div>
        </div>
      </FuPanel>
      <FuPanel title="Recent Activity" :basis="320" :loading="isLoading">
        <div>
          <div v-for="i in 6" :key="i" style="padding: 12px 0; border-bottom: 1px solid #eee">
            Event {{ i }}
          </div>
        </div>
      </FuPanel>
    </div>
  `});s.parameters={docs:{description:{story:"Simulates a 2s async load — panels start in skeleton state and resolve to real content automatically on mount."}}};const o=()=>({components:{FuPanel:d},template:`
    <div style="background: #f9fafb; padding: 40px; min-height: 100vh;">
      <div class="d-flex align-items-center justify-content-between mb-4">
        <h3 class="m-0 fw-semibold fs-5 text-dark">Operations</h3>
        <span class="text-muted small">Live system status</span>
      </div>

      <div style="display: flex; gap: 24px; height: 420px;">
        <FuPanel title="Needs Attention" :basis="320">
          <template #actions>
            <button style="background:none;border:0;cursor:pointer">⋮</button>
          </template>
          <div>
            <div v-for="i in 15" :key="i" style="padding: 12px 0; border-bottom: 1px solid #eee">
              Issue {{ i }}
            </div>
          </div>
        </FuPanel>

        <FuPanel title="Recent Activity" basis="360px">
          <div>
            <div v-for="i in 10" :key="i" style="padding: 12px 0; border-bottom: 1px solid #eee">
              Event {{ i }}
            </div>
          </div>
        </FuPanel>
      </div>
    </div>
  `});o.parameters={docs:{description:{story:`
A realistic dashboard layout using multiple **FuPanel** components side by side.

This example demonstrates:

- Independent scrolling per panel
- Header actions slot usage
- Different \`basis\` values per panel
- Flex-based layouts for internal tools and admin dashboards

#### Code Example
\`\`\`vue
<template>
  <div style="display: flex; gap: 24px; height: 420px;">
    <FuPanel title="Needs Attention" :basis="320" :loading="isLoading">
      <template #actions>
        <button>⋮</button>
      </template>
      <IssueList />
    </FuPanel>

    <FuPanel title="Recent Activity" basis="360px" :loading="isLoading">
      <ActivityFeed />
    </FuPanel>
  </div>
</template>
\`\`\`
      `}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`args => ({
  components: {
    FuPanel
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div style="height: 420px; display: flex; background: #f9fafb; padding: 24px;">
      <FuPanel v-bind="args">
        <template #actions>
          <button style="background:none;border:0;cursor:pointer">⋮</button>
        </template>
        <div>
          <div v-for="i in 20" :key="i" style="padding: 12px 0; border-bottom: 1px solid #eee">
            Item {{ i }}
          </div>
        </div>
      </FuPanel>
    </div>
  \`
})`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => ({
  components: {
    FuPanel
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div style="height: 420px; display: flex; background: #f9fafb; padding: 24px;">
      <FuPanel v-bind="args">
        <template #actions>
          <button style="background:none;border:0;cursor:pointer">⋮</button>
        </template>
        <div>
          <div v-for="i in 20" :key="i" style="padding: 12px 0; border-bottom: 1px solid #eee">
            Item {{ i }}
          </div>
        </div>
      </FuPanel>
    </div>
  \`
})`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`args => ({
  components: {
    FuPanel
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div style="height: 420px; display: flex; background: #f9fafb; padding: 24px;">
      <FuPanel v-bind="args">
        <p>This panel has no header actions.</p>
      </FuPanel>
    </div>
  \`
})`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`args => ({
  components: {
    FuPanel
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div style="height: 420px; display: flex; background: #f9fafb; padding: 24px;">
      <FuPanel v-bind="args">
        <template #actions>
          <button style="background:none;border:0;cursor:pointer">⋮</button>
        </template>
        <div>
          <div v-for="i in 20" :key="i" style="padding: 12px 0; border-bottom: 1px solid #eee">
            Item {{ i }}
          </div>
        </div>
      </FuPanel>
    </div>
  \`
})`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => ({
  components: {
    FuPanel
  },
  setup() {
    const isLoading = ref(true);
    setTimeout(() => isLoading.value = false, 2000);
    return {
      isLoading
    };
  },
  template: \`
    <div style="height: 420px; display: flex; gap: 24px; background: #f9fafb; padding: 24px;">
      <FuPanel title="Needs Attention" :basis="320" :loading="isLoading">
        <div>
          <div v-for="i in 8" :key="i" style="padding: 12px 0; border-bottom: 1px solid #eee">
            Issue {{ i }}
          </div>
        </div>
      </FuPanel>
      <FuPanel title="Recent Activity" :basis="320" :loading="isLoading">
        <div>
          <div v-for="i in 6" :key="i" style="padding: 12px 0; border-bottom: 1px solid #eee">
            Event {{ i }}
          </div>
        </div>
      </FuPanel>
    </div>
  \`
})`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`() => ({
  components: {
    FuPanel
  },
  template: \`
    <div style="background: #f9fafb; padding: 40px; min-height: 100vh;">
      <div class="d-flex align-items-center justify-content-between mb-4">
        <h3 class="m-0 fw-semibold fs-5 text-dark">Operations</h3>
        <span class="text-muted small">Live system status</span>
      </div>

      <div style="display: flex; gap: 24px; height: 420px;">
        <FuPanel title="Needs Attention" :basis="320">
          <template #actions>
            <button style="background:none;border:0;cursor:pointer">⋮</button>
          </template>
          <div>
            <div v-for="i in 15" :key="i" style="padding: 12px 0; border-bottom: 1px solid #eee">
              Issue {{ i }}
            </div>
          </div>
        </FuPanel>

        <FuPanel title="Recent Activity" basis="360px">
          <div>
            <div v-for="i in 10" :key="i" style="padding: 12px 0; border-bottom: 1px solid #eee">
              Event {{ i }}
            </div>
          </div>
        </FuPanel>
      </div>
    </div>
  \`
})`,...o.parameters?.docs?.source}}};const g=["Default","CustomBasis","NoActions","Loading","LoadingTransition","DashboardPreview"];export{t as CustomBasis,o as DashboardPreview,n as Default,a as Loading,s as LoadingTransition,i as NoActions,g as __namedExportsOrder,c as default};
