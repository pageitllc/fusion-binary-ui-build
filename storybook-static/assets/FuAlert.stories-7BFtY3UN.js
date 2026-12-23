import{al as n}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const g={title:"Fusion/Feedback/FuAlert",component:n,tags:["autodocs"],parameters:{docs:{description:{component:`
The **FuAlert** component provides contextual feedback messages such as success, warning, error, and informational notifications.

It is designed to be flexible, composable, and slot-driven.

---

## Features

- Five variants: \`info\`, \`danger\`, \`success\`, \`warning\`, \`dark\`
- Optional **icon**
- Optional **border**
- Optional **dismiss button**
- Custom **actions slot** for buttons like Retry, Undo, etc.
- Fully typed props
- Slot-based content for maximum flexibility

---

## Basic Usage

\`\`\`vue
<FuAlert variant="info">
  <b>Info alert!</b> Something happened.
</FuAlert>
\`\`\`

---

## With Icon

\`\`\`vue
<FuAlert variant="success" icon>
  <b>Success!</b> Operation completed.
</FuAlert>
\`\`\`

---

## Dismissible

\`\`\`vue
<FuAlert variant="danger" dismissible>
  This alert can be closed.
</FuAlert>
\`\`\`

---

## With Custom Actions (Retry Example)

\`\`\`vue
<FuAlert variant="danger" dismissible border>
  <b>Save failed.</b> Unable to process your request.

  <template #actions>
    <FusionButton
      size="sm"
      text="Retry"
      variant="subtle"
      @click="retry"
   />
   
   
  </template>
</FuAlert>
\`\`\`

---

## Slots

| Slot | Description |
|------|-------------|
| default | Main alert content |
| icon | Override default icon |
| actions | Custom action buttons |

---

## Props

| Prop | Type | Default | Description |
|------|------|----------|-------------|
| \`variant\` | \`"info" | "danger" | "success" | "warning" | "dark"\` | \`"info"\` | Visual style of the alert |
| \`icon\` | boolean | false | Show leading icon |
| \`border\` | boolean | false | Add border |
| \`dismissible\` | boolean | false | Show close button |
  `}}},argTypes:{variant:{control:"select",options:["info","danger","success","warning","dark"],description:"Visual appearance of the alert"},icon:{control:"boolean",description:"Show a leading icon"},border:{control:"boolean",description:"Add border around the alert"},dismissible:{control:"boolean",description:"Enable close button"}}},r={args:{variant:"info",icon:!1,border:!1,dismissible:!1},render:e=>({components:{FuAlert:n},setup(){return{args:e}},template:`
      <FuAlert v-bind="args">
        <b>Info alert! </b> Change a few things up and try submitting again.
      </FuAlert>
    `})},t={args:{variant:"success"},render:e=>({components:{FuAlert:n},setup(){return{args:e}},template:`
      <FuAlert v-bind="args">
        <b>Success alert!</b> Your changes were saved successfully.
      </FuAlert>
    `})},s={args:{variant:"danger"},render:e=>({components:{FuAlert:n},setup(){return{args:e}},template:`
      <FuAlert v-bind="args">
        <b>Danger alert!</b> Something went wrong. Please try again.
      </FuAlert>
    `})},a={args:{variant:"warning"},render:e=>({components:{FuAlert:n},setup(){return{args:e}},template:`
      <FuAlert v-bind="args">
        <b>Warning alert!</b> Please check your input.
      </FuAlert>
    `})},o={args:{variant:"dark"},render:e=>({components:{FuAlert:n},setup(){return{args:e}},template:`
      <FuAlert v-bind="args">
        <b>Dark alert!</b> Neutral notification content here.
      </FuAlert>
    `})},i={args:{variant:"success",icon:!0},render:e=>({components:{FuAlert:n},setup(){return{args:e}},template:`
      <FuAlert v-bind="args">
        <b>Success with Icon!</b> Operation completed smoothly.
      </FuAlert>
    `})},l={args:{variant:"info",border:!0},render:e=>({components:{FuAlert:n},setup(){return{args:e}},template:`
      <FuAlert v-bind="args">
        <b>Info alert with border!</b>
      </FuAlert>
    `})},u={args:{variant:"danger",dismissible:!0},render:e=>({components:{FuAlert:n},setup(){return{args:e}},template:`
      <FuAlert v-bind="args">
        <b>Dismissible alert!</b> You can close this alert.
      </FuAlert>
    `})},c={args:{variant:"warning",icon:!0,border:!0,dismissible:!0},render:e=>({components:{FuAlert:n},setup(){return{args:e}},template:`
      <FuAlert v-bind="args">
        <b>Full feature alert!</b> Icon, border, and dismissible enabled.
      </FuAlert>
    `})},d={args:{variant:"danger",dismissible:!0,border:!0},render:e=>({components:{FuAlert:n},setup(){return{args:e,retry:()=>{console.log("Retry clicked")}}},template:`
      <FuAlert v-bind="args">
        <b>Save failed.</b> Unable to process your request.

        <template #actions>
          <FusionButton
            size="sm"
            variant="subtle"
            @click="retry"
          >
            Retry
          </FusionButton>
        </template>
      </FuAlert>
    `})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "info",
    icon: false,
    border: false,
    dismissible: false
  },
  render: args => ({
    components: {
      FuAlert
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <FuAlert v-bind="args">
        <b>Info alert! </b> Change a few things up and try submitting again.
      </FuAlert>
    \`
  })
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "success"
  },
  render: args => ({
    components: {
      FuAlert
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <FuAlert v-bind="args">
        <b>Success alert!</b> Your changes were saved successfully.
      </FuAlert>
    \`
  })
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "danger"
  },
  render: args => ({
    components: {
      FuAlert
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <FuAlert v-bind="args">
        <b>Danger alert!</b> Something went wrong. Please try again.
      </FuAlert>
    \`
  })
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "warning"
  },
  render: args => ({
    components: {
      FuAlert
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <FuAlert v-bind="args">
        <b>Warning alert!</b> Please check your input.
      </FuAlert>
    \`
  })
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "dark"
  },
  render: args => ({
    components: {
      FuAlert
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <FuAlert v-bind="args">
        <b>Dark alert!</b> Neutral notification content here.
      </FuAlert>
    \`
  })
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "success",
    icon: true
  },
  render: args => ({
    components: {
      FuAlert
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <FuAlert v-bind="args">
        <b>Success with Icon!</b> Operation completed smoothly.
      </FuAlert>
    \`
  })
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "info",
    border: true
  },
  render: args => ({
    components: {
      FuAlert
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <FuAlert v-bind="args">
        <b>Info alert with border!</b>
      </FuAlert>
    \`
  })
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "danger",
    dismissible: true
  },
  render: args => ({
    components: {
      FuAlert
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <FuAlert v-bind="args">
        <b>Dismissible alert!</b> You can close this alert.
      </FuAlert>
    \`
  })
}`,...u.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "warning",
    icon: true,
    border: true,
    dismissible: true
  },
  render: args => ({
    components: {
      FuAlert
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <FuAlert v-bind="args">
        <b>Full feature alert!</b> Icon, border, and dismissible enabled.
      </FuAlert>
    \`
  })
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "danger",
    dismissible: true,
    border: true
  },
  render: args => ({
    components: {
      FuAlert
    },
    setup() {
      const retry = () => {
        console.log("Retry clicked");
      };
      return {
        args,
        retry
      };
    },
    template: \`
      <FuAlert v-bind="args">
        <b>Save failed.</b> Unable to process your request.

        <template #actions>
          <FusionButton
            size="sm"
            variant="subtle"
            @click="retry"
          >
            Retry
          </FusionButton>
        </template>
      </FuAlert>
    \`
  })
}`,...d.parameters?.docs?.source}}};const F=["Default","Success","Danger","Warning","Dark","WithIcon","WithBorder","Dismissible","FullFeature","WithRetryAction"];export{s as Danger,o as Dark,r as Default,u as Dismissible,c as FullFeature,t as Success,a as Warning,l as WithBorder,i as WithIcon,d as WithRetryAction,F as __namedExportsOrder,g as default};
