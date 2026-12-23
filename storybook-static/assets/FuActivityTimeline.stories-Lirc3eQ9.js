import{c as d,a_ as o,C as p,bb as n,b6 as c,aV as l,aM as v}from"./iframe-CyvmX4AN.js";import{F as m}from"./file-plus-ZJxRM9rE.js";import{S as a}from"./send-DYoJxBm6.js";import{S as y}from"./shield-check-BLKZPXog.js";import{R as u}from"./refresh-ccw-ByRZP0Z6.js";import"./preload-helper-Ct5FWWRu.js";/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g={name:"message-square-text",size:24,node:[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}],["path",{d:"M7 11h10",key:"1twpyw"}],["path",{d:"M7 15h6",key:"d9of3u"}],["path",{d:"M7 7h8",key:"af5zfr"}]]},h=d(g);/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b={name:"pen-line",size:24,node:[["path",{d:"M13 21h8",key:"1jsn5i"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}]],aliases:["edit-3"]},x=d(b),_={title:"Fusion/Display/FuActivityTimeline",component:n,tags:["autodocs"],parameters:{docs:{description:{component:`
**FuActivityTimeline** renders an append-only activity log as a vertical timeline.

Used in proposal history drawers and contract activity drawers to show events like sent, viewed, signed, declined, etc.

---

## Usage

Pass an array of pre-computed \`FuTimelineEvent\` objects. The domain-specific description/note logic stays in the consumer — this component handles only presentation.

\`\`\`ts
interface FuTimelineEvent {
  id: string
  type: string        // drives the icon colour (e.g. "signed", "declined")
  icon: Component     // any Vue component, typically a Lucide icon
  description: string // pre-computed readable label
  date: string        // pre-formatted date string
  version?: string | number  // optional version badge (e.g. "v2")
  note?: string | null       // optional context block below the description
}
\`\`\`

\`\`\`vue
<FuActivityTimeline :events="timelineEvents" />
\`\`\`
        `}}}},f=[{id:"1",type:"sent",icon:a,description:"Sent by Sarah to 2 recipients",date:"1 Oct 2026, 09:14",version:2},{id:"2",type:"viewed",icon:o,description:"John Appleseed (Approver) viewed the proposal",date:"1 Oct 2026, 10:32"},{id:"3",type:"change_requested",icon:h,description:"John Appleseed (Approver) requested changes",date:"1 Oct 2026, 11:05",note:"Please update the pricing section to reflect the Q4 discount."},{id:"4",type:"revised",icon:c,description:"Reopened for editing by Sarah",date:"2 Oct 2026, 08:45"},{id:"5",type:"sent",icon:u,description:"Resent by Sarah to 2 recipients",date:"2 Oct 2026, 09:00",version:3},{id:"6",type:"viewed",icon:o,description:"John Appleseed (Approver) viewed the proposal",date:"2 Oct 2026, 09:47"},{id:"7",type:"accepted",icon:l,description:"John Appleseed (Approver) accepted the proposal",date:"2 Oct 2026, 10:01"}],w=[{id:"1",type:"created",icon:m,description:"Created by Sarah",date:"28 Sep 2026, 14:00"},{id:"2",type:"sent",icon:a,description:"Sent to 2 recipients",date:"28 Sep 2026, 14:15"},{id:"3",type:"viewed",icon:o,description:"Jane Cooper (Signer) viewed the contract",date:"29 Sep 2026, 08:20"},{id:"4",type:"consent_given",icon:y,description:"Jane Cooper (Signer) consented to sign electronically",date:"29 Sep 2026, 08:21"},{id:"5",type:"signed",icon:x,description:"Jane Cooper (Signer) signed",date:"29 Sep 2026, 08:23"},{id:"6",type:"declined",icon:p,description:"Bob Martin (Signer) declined",date:"30 Sep 2026, 11:10",note:"I need to review this with our legal team first."}],S=[{id:"1",type:"sent",icon:a,description:"Sent by Sarah to 1 recipient",date:"1 Sep 2026, 09:00",version:1},{id:"2",type:"viewed",icon:o,description:"Alice Brown (Approver) viewed the proposal",date:"3 Sep 2026, 14:22"},{id:"3",type:"validity_extended",icon:v,description:"Validity extended by Sarah",date:"15 Sep 2026, 10:00",note:"Extended from 15 Sep 2026 to 30 Sep 2026"}],t={render:e=>({components:{FuActivityTimeline:n},setup(){return{args:e}},template:`
      <div style="max-width: 480px; padding: 24px; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px;">
        <FuActivityTimeline v-bind="args" />
      </div>
    `}),args:{events:f},parameters:{docs:{description:{story:"A full proposal lifecycle: sent → viewed → changes requested → revised → resent → accepted."}}}},i={render:e=>({components:{FuActivityTimeline:n},setup(){return{args:e}},template:`
      <div style="max-width: 480px; padding: 24px; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px;">
        <FuActivityTimeline v-bind="args" />
      </div>
    `}),args:{events:w},parameters:{docs:{description:{story:"Contract events including consent, signing, and a decline with a reason note."}}}},r={render:e=>({components:{FuActivityTimeline:n},setup(){return{args:e}},template:`
      <div style="max-width: 480px; padding: 24px; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px;">
        <FuActivityTimeline v-bind="args" />
      </div>
    `}),args:{events:S},parameters:{docs:{description:{story:"Shows a validity_extended event with a date-range note."}}}},s={render:e=>({components:{FuActivityTimeline:n},setup(){return{args:e}},template:`
      <div style="max-width: 480px; padding: 24px; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px;">
        <FuActivityTimeline v-bind="args" />
      </div>
    `}),args:{events:[]},parameters:{docs:{description:{story:"Empty state — shows the default 'No activity yet.' message."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FuActivityTimeline
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <div style="max-width: 480px; padding: 24px; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px;">
        <FuActivityTimeline v-bind="args" />
      </div>
    \`
  }),
  args: {
    events: proposalEvents
  },
  parameters: {
    docs: {
      description: {
        story: "A full proposal lifecycle: sent → viewed → changes requested → revised → resent → accepted."
      }
    }
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FuActivityTimeline
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <div style="max-width: 480px; padding: 24px; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px;">
        <FuActivityTimeline v-bind="args" />
      </div>
    \`
  }),
  args: {
    events: contractEvents
  },
  parameters: {
    docs: {
      description: {
        story: "Contract events including consent, signing, and a decline with a reason note."
      }
    }
  }
}`,...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FuActivityTimeline
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <div style="max-width: 480px; padding: 24px; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px;">
        <FuActivityTimeline v-bind="args" />
      </div>
    \`
  }),
  args: {
    events: validityExtendedEvents
  },
  parameters: {
    docs: {
      description: {
        story: "Shows a validity_extended event with a date-range note."
      }
    }
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FuActivityTimeline
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <div style="max-width: 480px; padding: 24px; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px;">
        <FuActivityTimeline v-bind="args" />
      </div>
    \`
  }),
  args: {
    events: []
  },
  parameters: {
    docs: {
      description: {
        story: "Empty state — shows the default 'No activity yet.' message."
      }
    }
  }
}`,...s.parameters?.docs?.source}}};const M=["ProposalActivity","ContractActivity","WithValidityExtension","Empty"];export{i as ContractActivity,s as Empty,t as ProposalActivity,r as WithValidityExtension,M as __namedExportsOrder,_ as default};
