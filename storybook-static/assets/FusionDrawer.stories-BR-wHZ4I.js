import{f as p,B as t,r as n,G as l}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const w={title:"Fusion/Overlays/FusionDrawer",component:t,tags:["autodocs"],argTypes:{open:{control:"boolean",description:"Controls drawer visibility."},title:{control:"text",description:"Drawer header title text."},position:{control:"select",options:["left","right","bottom"],description:"Sets the drawer position on screen."},size:{control:"select",options:["half","full"],description:"Sets the drawer size (half = 50%, full = 70%)."},showControls:{control:"boolean",description:"Toggles the header with navigation and close buttons."},canNext:{control:"boolean",description:"Enable the Next button."},canPrev:{control:"boolean",description:"Enable the Previous button."}},parameters:{docs:{description:{component:`
The **FusionDrawer** component provides a flexible, adaptive off-canvas panel that can slide in from **left**, **right**, or **bottom**.  
Navigation buttons automatically align to the *opposite edge* of the opening side —  
for example, drawers from the **right** show navigation on the **top-left corner**, and drawers from the **left** show it on the **top-right corner**.

---

### Props

| Prop | Type | Default | Description |
|------|------|----------|-------------|
| \`open\` | \`boolean\` | — | Controls visibility of the drawer. |
| \`title\` | \`string\` | — | Drawer header title text. |
| \`position\` | \`"left" | "right" | "bottom"\` | \`"right"\` | Sets where the drawer appears. |
| \`size\` | \`"half" | "full"\` | \`"half"\` | Determines the drawer width or height (depending on position). |
| \`showControls\` | \`boolean\` | \`true\` | Shows or hides the header and floating navigation. |
| \`canNext\` | \`boolean\` | — | Enables navigation forward. |
| \`canPrev\` | \`boolean\` | — | Enables navigation backward. |

---

### Events

| Event | Description |
|--------|-------------|
| \`close\` | Triggered when backdrop or Close button is clicked. |
| \`next\` | Triggered when Next button is clicked. |
| \`prev\` | Triggered when Previous button is clicked. |

---

###  Example Usage

\`\`\`vue
<template>
  <div style="padding: 2rem">
    <!-- Trigger -->
    <FusionButton
      text="Open Drawer"
      variant="solid"
      @click="open = true"
    />

    <!-- Drawer -->
    <FusionDrawer
      :open="open"
      position="right"
      size="full"
      :can-next="true"
      :can-prev="step > 1"
      @close="handleClose"
      @next="handleNext"
      @prev="handlePrev"
    >
      <!-- HEADER SLOT -->
      <template #header>
        <div style="display: flex; flex-direction: column;">
          <h4 style="margin: 0">Deal Details</h4>
          <small style="opacity: 0.6">
            Step {{ step }} of 3
          </small>
        </div>
      </template>

      <!-- BODY -->
      <div
        style="
          padding: 1.5rem;
          overflow: auto;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        "
      >
        <p>
          This drawer opens from the <strong>right</strong> and takes
          <strong>70% width</strong>.
        </p>

        <p>
          It is fully controlled by the parent component using the
          <code>open</code> state.
        </p>

        <div
          style="
            height: 500px;
            border-radius: 8px;
            background: var(--fu-surface-muted);
            display: flex;
            align-items: center;
            justify-content: center;
          "
        >
          Scrollable content area
        </div>

        <div style="display: flex; gap: 0.75rem; justify-content: flex-end">
          <FusionButton
            text="Close"
            variant="subtle"
            @click="handleClose"
          />

          <FusionButton
            text="Save"
            variant="solid"
          />
        </div>
      </div>
    </FusionDrawer>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";

import FusionDrawer from "@/components/drawer/FusionDrawer.vue";
import FusionButton from "@/components/button/FusionButton.vue";

/**
 * Drawer open state
 * Parent controls visibility
 */
const open = ref(false);

/**
 * Example step state
 * Used with can-next / can-prev
 */
const step = ref(1);

function handleClose() {
  open.value = false;
  step.value = 1; // optional reset
}

function handleNext() {
  if (step.value < 3) {
    step.value++;
  }
}

function handlePrev() {
  if (step.value > 1) {
    step.value--;
  }
}
<\/script>

\`\`\`
        `}}}},r={render:()=>({components:{FusionDrawer:t,FusionButton:p},setup(){return{open:n(!1)}},template:`
      <div style="padding:2rem;">
        <FusionButton text="Open Drawer (Right)" variant="solid" @click="open = true" />

        <FusionDrawer
          :open="open"
          position="right"
          size="half"
          title="Deal Overview"
          @close="open = false"
        >
          <p>This drawer slides from the <strong>right side</strong>.</p>
          <p>Notice navigation appears at the <strong>top-left corner</strong>.</p>
        </FusionDrawer>
      </div>
    `})},i={render:()=>({components:{FusionDrawer:t,FusionButton:p},setup(){return{open:n(!1)}},template:`
      <div style="padding:2rem;">
        <FusionButton text="Open Bottom Drawer" variant="solid" @click="open = true" />

        <FusionDrawer
          :open="open"
          position="bottom"
          size="full"
          title="Activity Feed"
          @close="open = false"
        >
          <p>This drawer slides from the <strong>bottom</strong>.</p>
          <p>Navigation (if enabled) is <strong>centered at the top</strong>.</p>
        </FusionDrawer>
      </div>
    `})},s={render:()=>({components:{FusionDrawer:t,FusionButton:p},setup(){return{open:n(!1)}},template:`
      <div style="padding:2rem;">
        <FusionButton text="Open Left Drawer" variant="solid" @click="open = true" />

        <FusionDrawer
          :open="open"
          position="left"
          size="half"
          title="Pipeline Filters"
          @close="open = false"
        >
          <p>This drawer slides from the <strong>left side</strong>.</p>
          <p>Navigation appears at the <strong>top-right corner</strong>.</p>
        </FusionDrawer>
      </div>
    `})},a={render:()=>({components:{FusionDrawer:t,FusionButton:p},setup(){const o=n(!1),c=["Overview","Details","Activity"],e=n(0),v=l(()=>c[e.value]),u=l(()=>e.value>0),d=l(()=>e.value<c.length-1);function g(){d.value&&e.value++}function f(){u.value&&e.value--}return{open:o,current:v,canPrev:u,canNext:d,nextStep:g,prevStep:f}},template:`
      <div style="padding:2rem;">
        <FusionButton text="Open Navigable Drawer" variant="solid" @click="open = true" />

        <FusionDrawer
          :open="open"
          position="right"
          size="full"
          :title="current"
          :can-next="canNext"
          :can-prev="canPrev"
          @close="open = false"
          @next="nextStep"
          @prev="prevStep"
        >
          <p>You are currently viewing the <strong>{{ current }}</strong> section.</p>
          <p>This demonstrates floating navigation in the <strong>top-left corner</strong> (right drawer).</p>
        </FusionDrawer>
      </div>
    `})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionDrawer,
      FusionButton
    },
    setup() {
      const open = ref(false);
      return {
        open
      };
    },
    template: \`
      <div style="padding:2rem;">
        <FusionButton text="Open Drawer (Right)" variant="solid" @click="open = true" />

        <FusionDrawer
          :open="open"
          position="right"
          size="half"
          title="Deal Overview"
          @close="open = false"
        >
          <p>This drawer slides from the <strong>right side</strong>.</p>
          <p>Notice navigation appears at the <strong>top-left corner</strong>.</p>
        </FusionDrawer>
      </div>
    \`
  })
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionDrawer,
      FusionButton
    },
    setup() {
      const open = ref(false);
      return {
        open
      };
    },
    template: \`
      <div style="padding:2rem;">
        <FusionButton text="Open Bottom Drawer" variant="solid" @click="open = true" />

        <FusionDrawer
          :open="open"
          position="bottom"
          size="full"
          title="Activity Feed"
          @close="open = false"
        >
          <p>This drawer slides from the <strong>bottom</strong>.</p>
          <p>Navigation (if enabled) is <strong>centered at the top</strong>.</p>
        </FusionDrawer>
      </div>
    \`
  })
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionDrawer,
      FusionButton
    },
    setup() {
      const open = ref(false);
      return {
        open
      };
    },
    template: \`
      <div style="padding:2rem;">
        <FusionButton text="Open Left Drawer" variant="solid" @click="open = true" />

        <FusionDrawer
          :open="open"
          position="left"
          size="half"
          title="Pipeline Filters"
          @close="open = false"
        >
          <p>This drawer slides from the <strong>left side</strong>.</p>
          <p>Navigation appears at the <strong>top-right corner</strong>.</p>
        </FusionDrawer>
      </div>
    \`
  })
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionDrawer,
      FusionButton
    },
    setup() {
      const open = ref(false);
      const steps = ["Overview", "Details", "Activity"];
      const index = ref(0);
      const current = computed(() => steps[index.value]);
      const canPrev = computed(() => index.value > 0);
      const canNext = computed(() => index.value < steps.length - 1);
      function nextStep() {
        if (canNext.value) index.value++;
      }
      function prevStep() {
        if (canPrev.value) index.value--;
      }
      return {
        open,
        current,
        canPrev,
        canNext,
        nextStep,
        prevStep
      };
    },
    template: \`
      <div style="padding:2rem;">
        <FusionButton text="Open Navigable Drawer" variant="solid" @click="open = true" />

        <FusionDrawer
          :open="open"
          position="right"
          size="full"
          :title="current"
          :can-next="canNext"
          :can-prev="canPrev"
          @close="open = false"
          @next="nextStep"
          @prev="prevStep"
        >
          <p>You are currently viewing the <strong>{{ current }}</strong> section.</p>
          <p>This demonstrates floating navigation in the <strong>top-left corner</strong> (right drawer).</p>
        </FusionDrawer>
      </div>
    \`
  })
}`,...a.parameters?.docs?.source}}};const x=["Default","Bottom","Left","WithNavigation"];export{i as Bottom,r as Default,s as Left,a as WithNavigation,x as __namedExportsOrder,w as default};
