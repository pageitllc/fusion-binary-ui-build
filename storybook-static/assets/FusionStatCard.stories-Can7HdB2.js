import{c as p,aU as d,aV as c,r as v}from"./iframe-CyvmX4AN.js";import{T as m}from"./target-eKJFHdGC.js";import{C as g}from"./calendar-B1Tlxr_m.js";import"./preload-helper-Ct5FWWRu.js";/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f={name:"clock-3",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6h4",key:"135r8i"}]]},u=p(f),S={title:"Fusion/Data Display/FusionStatCard",component:d,tags:["autodocs"],parameters:{docs:{description:{component:`
The \`FusionStatCard\` component is a flexible, responsive stat or info box for dashboards and analytics views.

It supports two variants:

- **icon-left** → Icon on the left, title & subtitle stacked on the right.  
- **title-top** → Title above the main value, minimal and clean for metric grids.

You can combine it inside grid layouts, such as 4-column Bootstrap or CSS Grid dashboards.

#### Example usage
\`\`\`vue
<template>
  <div class="row g-3">
    <div class="col-md-3">
      <FusionStatCard
        variant="icon-left"
        :icon="CheckCircle2"
        title="Completed"
        value="10"
        subtitle="This week"
      />
    </div>
    <div class="col-md-3">
      <FusionStatCard
        variant="title-top"
        title="Total Hours"
        value="120"
      />
    </div>
  </div>
</template>
\`\`\`
        `}}},argTypes:{variant:{control:{type:"select"},options:["icon-left","title-top"]},title:{control:"text"},value:{control:"text"},subtitle:{control:"text"},icon:{control:!1},bordered:{control:"boolean"},shadow:{control:"boolean"},loading:{control:"boolean"}}},r=l=>({components:{FusionStatCard:d},setup(){return{args:l}},template:`
    <div style="background: #f9fafb; padding: 32px;">
      <FusionStatCard v-bind="args" />
    </div>
  `}),t=r.bind({});t.args={variant:"title-top",title:"Open Tickets",value:"12",bordered:!0,href:"#tickets"};const e=r.bind({});e.args={variant:"icon-left",icon:c,value:"10",title:"Completed",subtitle:"In the last 7 days",bordered:!0,shadow:!1,loading:!1};const a=r.bind({});a.args={variant:"title-top",title:"Total Hours Booked",value:"120",bordered:!0,shadow:!1,loading:!1};const n=r.bind({});n.args={variant:"icon-left",title:"Completed",bordered:!0,shadow:!1,loading:!0};const o=r.bind({});o.args={variant:"title-top",title:"Total Hours Booked",bordered:!0,shadow:!1,loading:!0};const s=()=>({components:{FusionStatCard:d},setup(){const l=v(!0);return setTimeout(()=>l.value=!1,2e3),{isLoading:l,CheckCircle2:c,Clock3:u}},template:`
    <div style="background: #f9fafb; padding: 32px; display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px;">
      <FusionStatCard
        variant="icon-left"
        :icon="CheckCircle2"
        title="Completed"
        value="10"
        subtitle="This week"
        :loading="isLoading"
        bordered
      />
      <FusionStatCard
        variant="title-top"
        title="Total Hours"
        value="120"
        :loading="isLoading"
        bordered
      />
    </div>
  `});s.parameters={docs:{description:{story:"Simulates a 2s async load — cards start in skeleton state and resolve to real data automatically on mount."}}};const i=()=>({components:{FusionStatCard:d},setup(){return{CheckCircle2:c,Clock3:u,Calendar:g,Target:m}},template:`
    <div style="background: #f9fafb; padding: 40px; min-height: 100vh;">
      <div class="d-flex align-items-center justify-content-between mb-4">
        <h3 class="m-0 fw-semibold fs-5 text-dark">Team Performance Overview</h3>
        <span class="text-muted small">Last updated 5 mins ago</span>
      </div>

      <div class="row g-4">
        <div class="col-12 col-sm-6 col-lg-3">
          <FusionStatCard
            :icon="CheckCircle2"
            variant="icon-left"
            value="10"
            title="Completed"
            subtitle="This week"
          />
        </div>
        <div class="col-12 col-sm-6 col-lg-3">
          <FusionStatCard
            :icon="Clock3"
            variant="icon-left"
            value="24h"
            title="Tracked"
            subtitle="This week"
          />
        </div>
        <div class="col-12 col-sm-6 col-lg-3">
          <FusionStatCard
            :icon="Calendar"
            variant="title-top"
            title="Total Hours Booked"
            value="120"
          />
        </div>
        <div class="col-12 col-sm-6 col-lg-3">
          <FusionStatCard
            :icon="Target"
            variant="title-top"
            title="Active Projects"
            value="8"
            subtitle="Ongoing"
          />
        </div>
      </div>
    </div>
  `});i.parameters={docs:{description:{story:`
A full dashboard preview using **FusionStatCard** inside a responsive Bootstrap grid.

\`\`\`vue
<template>
  <div class="row g-4">
    <div class="col-12 col-sm-6 col-lg-3">
      <FusionStatCard
        :icon="CheckCircle2"
        variant="icon-left"
        value="10"
        title="Completed"
        subtitle="This week"
      />
    </div>
    <div class="col-12 col-sm-6 col-lg-3">
      <FusionStatCard
        variant="title-top"
        title="Active Projects"
        value="8"
        subtitle="Ongoing"
      />
    </div>
  </div>
</template>
\`\`\`
      `}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => ({
  components: {
    FusionStatCard
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div style="background: #f9fafb; padding: 32px;">
      <FusionStatCard v-bind="args" />
    </div>
  \`
})`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`args => ({
  components: {
    FusionStatCard
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div style="background: #f9fafb; padding: 32px;">
      <FusionStatCard v-bind="args" />
    </div>
  \`
})`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`args => ({
  components: {
    FusionStatCard
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div style="background: #f9fafb; padding: 32px;">
      <FusionStatCard v-bind="args" />
    </div>
  \`
})`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`args => ({
  components: {
    FusionStatCard
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div style="background: #f9fafb; padding: 32px;">
      <FusionStatCard v-bind="args" />
    </div>
  \`
})`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`args => ({
  components: {
    FusionStatCard
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div style="background: #f9fafb; padding: 32px;">
      <FusionStatCard v-bind="args" />
    </div>
  \`
})`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => ({
  components: {
    FusionStatCard
  },
  setup() {
    const isLoading = ref(true);
    setTimeout(() => isLoading.value = false, 2000);
    return {
      isLoading,
      CheckCircle2,
      Clock3
    };
  },
  template: \`
    <div style="background: #f9fafb; padding: 32px; display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px;">
      <FusionStatCard
        variant="icon-left"
        :icon="CheckCircle2"
        title="Completed"
        value="10"
        subtitle="This week"
        :loading="isLoading"
        bordered
      />
      <FusionStatCard
        variant="title-top"
        title="Total Hours"
        value="120"
        :loading="isLoading"
        bordered
      />
    </div>
  \`
})`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`() => ({
  components: {
    FusionStatCard
  },
  setup() {
    return {
      CheckCircle2,
      Clock3,
      Calendar,
      Target
    };
  },
  template: \`
    <div style="background: #f9fafb; padding: 40px; min-height: 100vh;">
      <div class="d-flex align-items-center justify-content-between mb-4">
        <h3 class="m-0 fw-semibold fs-5 text-dark">Team Performance Overview</h3>
        <span class="text-muted small">Last updated 5 mins ago</span>
      </div>

      <div class="row g-4">
        <div class="col-12 col-sm-6 col-lg-3">
          <FusionStatCard
            :icon="CheckCircle2"
            variant="icon-left"
            value="10"
            title="Completed"
            subtitle="This week"
          />
        </div>
        <div class="col-12 col-sm-6 col-lg-3">
          <FusionStatCard
            :icon="Clock3"
            variant="icon-left"
            value="24h"
            title="Tracked"
            subtitle="This week"
          />
        </div>
        <div class="col-12 col-sm-6 col-lg-3">
          <FusionStatCard
            :icon="Calendar"
            variant="title-top"
            title="Total Hours Booked"
            value="120"
          />
        </div>
        <div class="col-12 col-sm-6 col-lg-3">
          <FusionStatCard
            :icon="Target"
            variant="title-top"
            title="Active Projects"
            value="8"
            subtitle="Ongoing"
          />
        </div>
      </div>
    </div>
  \`
})`,...i.parameters?.docs?.source}}};const T=["AsLink","IconLeft","TitleTop","LoadingIconLeft","LoadingTitleTop","LoadingTransition","DashboardPreview"];export{t as AsLink,i as DashboardPreview,e as IconLeft,n as LoadingIconLeft,o as LoadingTitleTop,s as LoadingTransition,a as TitleTop,T as __namedExportsOrder,S as default};
