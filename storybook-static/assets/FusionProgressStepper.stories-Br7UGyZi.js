import{av as o,r as a}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const m={title:"Fusion/Navigation/FusionProgressStepper",component:o,tags:["autodocs"],parameters:{docs:{description:{component:`
The **FusionProgressStepper** component provides a lightweight, animated progress indicator used across setup wizards, onboarding flows, or multi-step forms.

It supports both **plain progress bars** and **labeled step indicators** for responsive or guided experiences.

---

###  Features
- Animated linear progress bar  
- Clickable step labels and circles  
- Configurable step count and current step  
- Matches Fusion Binary color tokens  
- Works in modals, sidebars, or forms  

---

###  Props

| Prop | Type | Default | Description |
|------|------|----------|-------------|
| \`currentStep\` | \`number\` | — | The current active step index (0-based) |
| \`totalSteps\` | \`number\` | — | Total number of steps in the process |
| \`showLabels\` | \`boolean\` | \`false\` | Whether to display step circles and labels below the bar |
| \`steps\` | \`{ title: string }[]\` | — | Array of step titles to render if \`showLabels\` is enabled |
| \`@step-click\` | \`(index: number) => void\` | — | Emitted when a user clicks on a label or circle |

---

### Usage Example

\`\`\`vue
<template>
  <FusionProgressStepper
    :current-step="currentStep"
    :total-steps="steps.length"
    :steps="steps"
    show-labels
    @step-click="goToStep"
  />
</template>

<script setup lang="ts">
import FusionProgressStepper from "@/components/progress/FusionProgressStepper.vue"

const steps = [
  { title: "Details" },
  { title: "Availability" },
  { title: "Advanced" },
]

const currentStep = 1
const goToStep = (index: number) => {
  currentStep = index
}
<\/script>
\`\`\`
        `}}}},n={render:t=>({components:{FusionProgressStepper:o},setup(){return{args:t}},template:`
      <div style="max-width: 600px; margin: 2rem auto;">
        <FusionProgressStepper v-bind="args" />
      </div>
    `}),args:{currentStep:1,totalSteps:5,showLabels:!1},parameters:{docs:{description:{story:"A simple, clean linear progress bar showing completion percentage based on current step."}}}},r={render:t=>({components:{FusionProgressStepper:o},setup(){const e=a(1);return{args:t,currentStep:e,goToStep:p=>{e.value=p}}},template:`
      <div style="max-width: 600px; margin: 2rem auto;">
        <FusionProgressStepper
          v-bind="args"
          :current-step="currentStep"
          @step-click="goToStep"
        />
        <p style="text-align:center; margin-top: 1rem;">Active Step: {{ currentStep + 1 }}</p>
      </div>
    `}),args:{currentStep:1,totalSteps:3,showLabels:!0,steps:[{title:"Details"},{title:"Availability"},{title:"Advanced"}]},parameters:{docs:{description:{story:"Displays a stepper with clickable labels and active step highlighting for multi-step flows."}}}},s={render:t=>({components:{FusionProgressStepper:o},setup(){const e=a(0);return{args:t,currentStep:e,next:()=>{e.value<t.totalSteps-1&&e.value++},prev:()=>{e.value>0&&e.value--},goToStep:l=>{e.value=l}}},template:`
      <div style="max-width: 600px; margin: 2rem auto; text-align: center;">
        <FusionProgressStepper
          v-bind="args"
          :current-step="currentStep"
          @step-click="goToStep"
        />

        <div style="margin-top: 1.5rem;">
          <FusionButton variant="outline" size="sm" @click="prev" style="margin-right: 0.5rem;">Previous</FusionButton>
          <FusionButton variant="solid" size="sm" @click="next">Next</FusionButton>
        </div>

        <p style="margin-top: 1rem;">Current Step: {{ currentStep + 1 }} / {{ args.totalSteps }}</p>
      </div>
    `}),args:{totalSteps:4,showLabels:!0,steps:[{title:"Step 1"},{title:"Step 2"},{title:"Step 3"},{title:"Step 4"}]},parameters:{docs:{description:{story:"A fully interactive stepper that supports both clickable step labels and Next/Previous navigation buttons."}}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FusionProgressStepper
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <div style="max-width: 600px; margin: 2rem auto;">
        <FusionProgressStepper v-bind="args" />
      </div>
    \`
  }),
  args: {
    currentStep: 1,
    totalSteps: 5,
    showLabels: false
  },
  parameters: {
    docs: {
      description: {
        story: "A simple, clean linear progress bar showing completion percentage based on current step."
      }
    }
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FusionProgressStepper
    },
    setup() {
      const currentStep = ref(1);
      const goToStep = (index: number) => {
        currentStep.value = index;
      };
      return {
        args,
        currentStep,
        goToStep
      };
    },
    template: \`
      <div style="max-width: 600px; margin: 2rem auto;">
        <FusionProgressStepper
          v-bind="args"
          :current-step="currentStep"
          @step-click="goToStep"
        />
        <p style="text-align:center; margin-top: 1rem;">Active Step: {{ currentStep + 1 }}</p>
      </div>
    \`
  }),
  args: {
    currentStep: 1,
    totalSteps: 3,
    showLabels: true,
    steps: [{
      title: "Details"
    }, {
      title: "Availability"
    }, {
      title: "Advanced"
    }]
  },
  parameters: {
    docs: {
      description: {
        story: "Displays a stepper with clickable labels and active step highlighting for multi-step flows."
      }
    }
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FusionProgressStepper
    },
    setup() {
      const currentStep = ref(0);
      const next = () => {
        if (currentStep.value < args.totalSteps - 1) currentStep.value++;
      };
      const prev = () => {
        if (currentStep.value > 0) currentStep.value--;
      };
      const goToStep = (index: number) => {
        currentStep.value = index;
      };
      return {
        args,
        currentStep,
        next,
        prev,
        goToStep
      };
    },
    template: \`
      <div style="max-width: 600px; margin: 2rem auto; text-align: center;">
        <FusionProgressStepper
          v-bind="args"
          :current-step="currentStep"
          @step-click="goToStep"
        />

        <div style="margin-top: 1.5rem;">
          <FusionButton variant="outline" size="sm" @click="prev" style="margin-right: 0.5rem;">Previous</FusionButton>
          <FusionButton variant="solid" size="sm" @click="next">Next</FusionButton>
        </div>

        <p style="margin-top: 1rem;">Current Step: {{ currentStep + 1 }} / {{ args.totalSteps }}</p>
      </div>
    \`
  }),
  args: {
    totalSteps: 4,
    showLabels: true,
    steps: [{
      title: "Step 1"
    }, {
      title: "Step 2"
    }, {
      title: "Step 3"
    }, {
      title: "Step 4"
    }]
  },
  parameters: {
    docs: {
      description: {
        story: "A fully interactive stepper that supports both clickable step labels and Next/Previous navigation buttons."
      }
    }
  }
}`,...s.parameters?.docs?.source}}};const g=["Basic","WithLabels","Interactive"];export{n as Basic,s as Interactive,r as WithLabels,g as __namedExportsOrder,m as default};
