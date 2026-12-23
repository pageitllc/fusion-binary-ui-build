import{a7 as a,a8 as o,a9 as r}from"./iframe-CyvmX4AN.js";import{M as c}from"./mail-Cf8bhB9L.js";import"./preload-helper-Ct5FWWRu.js";const d={title:"Fusion/Data Display/FusionActivityItem",component:o,tags:["autodocs"],parameters:{docs:{description:{component:`
The **FusionActivityItem** component displays an individual activity entry in a vertical timeline.

Each item includes:
- An activity icon
- Title and supporting context (e.g. file name)
- Timestamp
- User avatar or initials

---

## Icon usage

The \`icon\` prop expects a **Vue component**, typically from \`@lucide/vue\`.

\`\`\`ts
import { FileText } from "@lucide/vue";
\`\`\`

Then pass it directly:

\`\`\`vue
<FusionActivityItem :icon="FileText" />
\`\`\`

---

## Interaction

This component is **interactive by design**:

- Cursor changes on hover
- Card lifts slightly
- Emits a native \`click\` event

It is intended to be used as a **navigation or drill-down trigger**.

---

## Example (click handling)

\`\`\`vue
<template>
  <FusionActivityItem
    :icon="FileText"
    title="Document Uploaded"
    fileName="Proposal.pdf"
    timestamp="Just now"
    userName="Romeo"
    @click="openActivity"
  />
</template>

<script setup>
import { FileText } from "@lucide/vue";

function openActivity() {
  console.log("Activity clicked");
}
<\/script>
\`\`\`
        `}}},argTypes:{icon:{control:!1,description:"Lucide icon component representing the activity type."},title:{control:"text",description:"Primary activity title or description."},fileName:{control:"text",description:"Associated file, note, or contextual label."},timestamp:{control:"text",description:"When the activity occurred."},userName:{control:"text",description:"Name of the user who performed the activity."},userAvatar:{control:"text",description:"Optional user avatar URL. Falls back to initials when omitted."}}},e={args:{icon:a,title:"Proposal Document Uploaded",fileName:"Company_Overview.pdf",timestamp:"Today at 2:45 PM",userName:"Nathan Caldwell",userAvatar:"https://storage.googleapis.com/pageit-bucket/01J47TZXPQBE50Y1QV4599FE3W.png"}},t={args:{icon:c,title:"Follow-up Email Sent to Client",fileName:"Re: Skkido Platform Demo",timestamp:"Yesterday at 4:05 PM",userName:"Maya Thompson",userAvatar:"https://randomuser.me/api/portraits/women/12.jpg"}},i={render:()=>({components:{FusionActivityItem:o},setup(){function s(){console.log("Activity clicked"),alert("Activity clicked")}return{FileText:a,openActivity:s}},template:`
      <FusionActivityItem
        :icon="FileText"
        title="Document Uploaded"
        fileName="Proposal.pdf"
        timestamp="Just now"
        userName="Romeo"
        @click="openActivity"
      />
    `})},n={render:()=>({components:{FusionActivityItem:o},setup(){return{activities:[{icon:a,title:"Document Uploaded",fileName:"Skylark_Proposal_V2.pdf",timestamp:"Today at 1:45 PM",userName:"Nathan Caldwell"},{icon:r,title:"Attachment Added to Deal",fileName:"Budget_Breakdown.xlsx",timestamp:"Today at 3:22 PM",userName:"Tomy Jackson"}]}},template:`
      <div class="fu-activity-list">
        <FusionActivityItem
          v-for="(item, index) in activities"
          :key="index"
          v-bind="item"
        />
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    icon: FileText,
    title: "Proposal Document Uploaded",
    fileName: "Company_Overview.pdf",
    timestamp: "Today at 2:45 PM",
    userName: "Nathan Caldwell",
    userAvatar: "https://storage.googleapis.com/pageit-bucket/01J47TZXPQBE50Y1QV4599FE3W.png"
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    icon: Mail,
    title: "Follow-up Email Sent to Client",
    fileName: "Re: Skkido Platform Demo",
    timestamp: "Yesterday at 4:05 PM",
    userName: "Maya Thompson",
    userAvatar: "https://randomuser.me/api/portraits/women/12.jpg"
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionActivityItem
    },
    setup() {
      function openActivity() {
        console.log("Activity clicked");
        alert("Activity clicked");
      }
      return {
        FileText,
        openActivity
      };
    },
    template: \`
      <FusionActivityItem
        :icon="FileText"
        title="Document Uploaded"
        fileName="Proposal.pdf"
        timestamp="Just now"
        userName="Romeo"
        @click="openActivity"
      />
    \`
  })
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionActivityItem
    },
    setup() {
      const activities = [{
        icon: FileText,
        title: "Document Uploaded",
        fileName: "Skylark_Proposal_V2.pdf",
        timestamp: "Today at 1:45 PM",
        userName: "Nathan Caldwell"
      }, {
        icon: Paperclip,
        title: "Attachment Added to Deal",
        fileName: "Budget_Breakdown.xlsx",
        timestamp: "Today at 3:22 PM",
        userName: "Tomy Jackson"
      }];
      return {
        activities
      };
    },
    template: \`
      <div class="fu-activity-list">
        <FusionActivityItem
          v-for="(item, index) in activities"
          :key="index"
          v-bind="item"
        />
      </div>
    \`
  })
}`,...n.parameters?.docs?.source}}};const u=["DocumentUploaded","EmailSent","Interactive","TimelineView"];export{e as DocumentUploaded,t as EmailSent,i as Interactive,n as TimelineView,u as __namedExportsOrder,d as default};
