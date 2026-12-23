import{f as s,ai as o,r as t}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const p={title:"Fusion/Overlays/FusionPreviewModal",component:o,tags:["autodocs"],argTypes:{isVisible:{control:"boolean",description:"Controls visibility of the preview modal."}},parameters:{docs:{description:{component:`
The **FusionPreviewModal** is a full-screen, preview-only modal designed for
client-facing previews such as **forms, proposals, scheduling pages, and documents**.

Unlike standard modals, this component:
- Always occupies the full viewport
- Locks background scrolling
- Uses two fixed headers (primary + secondary)
- Allows only the body area to scroll
- Is optimized for read-only or simulated client interaction

---

### Features
- Full-screen preview overlay
- Background scroll lock
- Two static headers
- Scrollable body area
- Slot-based header composition
- Default close action using \`FusionButton\`
- Emits only \`close\`

---

### Example Usage

\`\`\`vue
<template>
  <FusionButton variant="solid" @click="open">
    Open Preview
  </FusionButton>

  <FusionPreviewModal
    :isVisible="isPreviewVisible"
    @close="close"
  >
    <!-- Primary header (left side) -->
    <template #header-left>
      <strong>Client Preview</strong>
    </template>

    <!-- Primary header (right side) -->
    <template #header-right>
      <FusionButton variant="subtle" @click="close">
        Exit Preview
      </FusionButton>
    </template>

    <!-- Secondary header -->
    <template #subheader>
      Page 1 of 4 · About
    </template>

    <!-- Scrollable body -->
    <div style="padding: 2rem; max-width: 720px; margin: 0 auto;">
      <h1>Welcome to Skkido</h1>
      <p>
        This is a full-screen preview simulating how a client will experience
        a form, proposal, or scheduling page.
      </p>

      <p>
        Only this content area scrolls. Headers remain fixed.
      </p>
    </div>
  </FusionPreviewModal>
</template>

<script setup>
import { ref } from "vue"
import FusionPreviewModal from "./FusionPreviewModal.vue"
import FusionButton from "../button/FusionButton.vue"

// Control visibility of the preview modal
const isPreviewVisible = ref(false)

// Open preview
const open = () => {
  isPreviewVisible.value = true
}

// Close preview
const close = () => {
  isPreviewVisible.value = false
}
<\/script>
\`\`\`
  `}}}},i={render:()=>({components:{FusionPreviewModal:o,FusionButton:s},setup(){const e=t(!1);return{isVisible:e,open:()=>e.value=!0,close:()=>e.value=!1}},template:`
      <div>
        <FusionButton variant="solid" @click="open">
          Open Preview
        </FusionButton>

        <FusionPreviewModal :isVisible="isVisible" @close="close">
          <template #header-left>
            <strong>Preview Mode</strong>
          </template>

          <template #subheader>
            Static preview header
          </template>

          <div style="padding: 2rem">
            <p>This is a basic preview body.</p>
            <p>The content here is scrollable.</p>
          </div>
        </FusionPreviewModal>
      </div>
    `})},n={render:()=>({components:{FusionPreviewModal:o,FusionButton:s},setup(){const e=t(!1);return{isVisible:e,open:()=>e.value=!0,close:()=>e.value=!1}},template:`
      <div>
        <FusionButton variant="subtle" @click="open">
          Preview Lead Form
        </FusionButton>

        <FusionPreviewModal :isVisible="isVisible" @close="close">
          <template #header-left>
            <strong>Lead Capture Preview</strong>
          </template>

          <template #subheader>
            Public form · Nothing will be submitted
          </template>

          <div style="padding: 2rem; max-width: 640px; margin: 0 auto;">
            <h2>Tell us about your project</h2>

            <label>Name</label>
            <input class="fu-input" placeholder="Your name" />

            <label>Email</label>
            <input class="fu-input" placeholder="you@email.com" />

            <label>Message</label>
            <textarea class="fu-input" rows="4"></textarea>

            <FusionButton variant="solid" style="margin-top: 1rem;">
              Submit (Preview)
            </FusionButton>
          </div>
        </FusionPreviewModal>
      </div>
    `})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionPreviewModal,
      FusionButton
    },
    setup() {
      const isVisible = ref(false);
      const open = () => isVisible.value = true;
      const close = () => isVisible.value = false;
      return {
        isVisible,
        open,
        close
      };
    },
    template: \`
      <div>
        <FusionButton variant="solid" @click="open">
          Open Preview
        </FusionButton>

        <FusionPreviewModal :isVisible="isVisible" @close="close">
          <template #header-left>
            <strong>Preview Mode</strong>
          </template>

          <template #subheader>
            Static preview header
          </template>

          <div style="padding: 2rem">
            <p>This is a basic preview body.</p>
            <p>The content here is scrollable.</p>
          </div>
        </FusionPreviewModal>
      </div>
    \`
  })
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionPreviewModal,
      FusionButton
    },
    setup() {
      const isVisible = ref(false);
      const open = () => isVisible.value = true;
      const close = () => isVisible.value = false;
      return {
        isVisible,
        open,
        close
      };
    },
    template: \`
      <div>
        <FusionButton variant="subtle" @click="open">
          Preview Lead Form
        </FusionButton>

        <FusionPreviewModal :isVisible="isVisible" @close="close">
          <template #header-left>
            <strong>Lead Capture Preview</strong>
          </template>

          <template #subheader>
            Public form · Nothing will be submitted
          </template>

          <div style="padding: 2rem; max-width: 640px; margin: 0 auto;">
            <h2>Tell us about your project</h2>

            <label>Name</label>
            <input class="fu-input" placeholder="Your name" />

            <label>Email</label>
            <input class="fu-input" placeholder="you@email.com" />

            <label>Message</label>
            <textarea class="fu-input" rows="4"></textarea>

            <FusionButton variant="solid" style="margin-top: 1rem;">
              Submit (Preview)
            </FusionButton>
          </div>
        </FusionPreviewModal>
      </div>
    \`
  })
}`,...n.parameters?.docs?.source}}};const c=["BasicPreview","FormPreview"];export{i as BasicPreview,n as FormPreview,c as __namedExportsOrder,p as default};
