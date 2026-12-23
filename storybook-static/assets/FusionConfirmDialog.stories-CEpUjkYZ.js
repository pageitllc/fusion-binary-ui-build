import{f as c,ag as s,r as i}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const b={title:"Fusion/Overlays/FusionConfirmDialog",component:s,tags:["autodocs"],argTypes:{variant:{control:"select",options:["confirm","warning","delete"],description:"Defines the intent and visual style of the dialog."},title:{control:"text",description:"Primary confirmation title shown to the user."},message:{control:"text",description:"Supporting message explaining the impact of the action."},confirmText:{control:"text",description:"Label for the primary confirm button."}},parameters:{docs:{description:{component:`
The **FusionConfirmDialog** component is a focused, action-first dialog
used for destructive or high-impact actions.

## When to use

Use this dialog when the user is about to:

- Delete data
- Lock or suspend an account
- Perform an irreversible action
- Confirm a risky operation

Do **not** use it for forms, long content, multi-step flows,
or informational messages.

---

## Design principles

- No header or close icon  
- Confirm button is visually emphasized  
- Variant communicates severity  
- Enter = confirm  
- Escape = cancel  

---

## Variants

| Variant | Usage |
|---------|--------|
| confirm | Neutral confirmation |
| warning | Risky but reversible |
| delete  | Destructive action |

---

## Loading state

When \`loading\` is true:

- Confirm button shows spinner
- Confirm button is disabled
- Cancel can optionally be disabled

Parent component controls loading state.
        `}}}},t={args:{variant:"confirm",title:"Confirm action",message:"Are you sure you want to continue?",confirmText:"Confirm"},render:e=>({components:{FusionConfirmDialog:s,FusionButton:c},setup(){const n=i(!1);return{args:e,isVisible:n,open:()=>n.value=!0,close:()=>n.value=!1}},template:`
      <FusionButton @click="open">
        Open Confirm Dialog
      </FusionButton>

      <FusionConfirmDialog
        v-bind="args"
        :isVisible="isVisible"
        @cancel="close"
        @confirm="close"
      />
    `})},a={args:{variant:"warning",title:"Lock account?",message:"The user will be logged out of all active sessions.",confirmText:"Lock account"},render:e=>({components:{FusionConfirmDialog:s,FusionButton:c},setup(){const n=i(!1);return{args:e,isVisible:n,open:()=>n.value=!0,close:()=>n.value=!1}},template:`
      <FusionButton variant="outline" @click="open">
        Open Warning Dialog
      </FusionButton>

      <FusionConfirmDialog
        v-bind="args"
        :isVisible="isVisible"
        @cancel="close"
        @confirm="close"
      />
    `})},r={args:{variant:"delete",title:"Delete user?",message:"This action cannot be undone.",confirmText:"Yes, delete"},render:e=>({components:{FusionConfirmDialog:s,FusionButton:c},setup(){const n=i(!1);return{args:e,isVisible:n,open:()=>n.value=!0,close:()=>n.value=!1}},template:`
      <FusionButton variant="danger" @click="open">
        Open Delete Dialog
      </FusionButton>

      <FusionConfirmDialog
        v-bind="args"
        :isVisible="isVisible"
        @cancel="close"
        @confirm="close"
      />
    `})},l={args:{variant:"delete",title:"Delete user?",message:"This action cannot be undone.",confirmText:"Delete"},render:e=>({components:{FusionConfirmDialog:s,FusionButton:c},setup(){const n=i(!1),o=i(!1);return{args:e,isVisible:n,loading:o,open:()=>n.value=!0,close:()=>{o.value||(n.value=!1)},handleConfirm:async()=>{o.value=!0,await new Promise(m=>setTimeout(m,2e3)),o.value=!1,n.value=!1}}},template:`
      <FusionButton variant="danger" @click="open">
        Open Async Delete Dialog
      </FusionButton>

      <FusionConfirmDialog
        v-bind="args"
        :isVisible="isVisible"
        :loading="loading"
        @cancel="close"
        @confirm="handleConfirm"
      />
    `})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "confirm",
    title: "Confirm action",
    message: "Are you sure you want to continue?",
    confirmText: "Confirm"
  },
  render: args => ({
    components: {
      FusionConfirmDialog,
      FusionButton
    },
    setup() {
      const isVisible = ref(false);
      const open = () => isVisible.value = true;
      const close = () => isVisible.value = false;
      return {
        args,
        isVisible,
        open,
        close
      };
    },
    template: \`
      <FusionButton @click="open">
        Open Confirm Dialog
      </FusionButton>

      <FusionConfirmDialog
        v-bind="args"
        :isVisible="isVisible"
        @cancel="close"
        @confirm="close"
      />
    \`
  })
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "warning",
    title: "Lock account?",
    message: "The user will be logged out of all active sessions.",
    confirmText: "Lock account"
  },
  render: args => ({
    components: {
      FusionConfirmDialog,
      FusionButton
    },
    setup() {
      const isVisible = ref(false);
      const open = () => isVisible.value = true;
      const close = () => isVisible.value = false;
      return {
        args,
        isVisible,
        open,
        close
      };
    },
    template: \`
      <FusionButton variant="outline" @click="open">
        Open Warning Dialog
      </FusionButton>

      <FusionConfirmDialog
        v-bind="args"
        :isVisible="isVisible"
        @cancel="close"
        @confirm="close"
      />
    \`
  })
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "delete",
    title: "Delete user?",
    message: "This action cannot be undone.",
    confirmText: "Yes, delete"
  },
  render: args => ({
    components: {
      FusionConfirmDialog,
      FusionButton
    },
    setup() {
      const isVisible = ref(false);
      const open = () => isVisible.value = true;
      const close = () => isVisible.value = false;
      return {
        args,
        isVisible,
        open,
        close
      };
    },
    template: \`
      <FusionButton variant="danger" @click="open">
        Open Delete Dialog
      </FusionButton>

      <FusionConfirmDialog
        v-bind="args"
        :isVisible="isVisible"
        @cancel="close"
        @confirm="close"
      />
    \`
  })
}`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "delete",
    title: "Delete user?",
    message: "This action cannot be undone.",
    confirmText: "Delete"
  },
  render: args => ({
    components: {
      FusionConfirmDialog,
      FusionButton
    },
    setup() {
      const isVisible = ref(false);
      const loading = ref(false);
      const open = () => isVisible.value = true;
      const close = () => {
        if (!loading.value) {
          isVisible.value = false;
        }
      };
      const handleConfirm = async () => {
        loading.value = true;

        // simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        loading.value = false;
        isVisible.value = false;
      };
      return {
        args,
        isVisible,
        loading,
        open,
        close,
        handleConfirm
      };
    },
    template: \`
      <FusionButton variant="danger" @click="open">
        Open Async Delete Dialog
      </FusionButton>

      <FusionConfirmDialog
        v-bind="args"
        :isVisible="isVisible"
        :loading="loading"
        @cancel="close"
        @confirm="handleConfirm"
      />
    \`
  })
}`,...l.parameters?.docs?.source}}};const v=["Confirm","Warning","Delete","AsyncLoading"];export{l as AsyncLoading,t as Confirm,r as Delete,a as Warning,v as __namedExportsOrder,b as default};
