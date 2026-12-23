import{aa as s,ab as r,ac as l}from"./iframe-CyvmX4AN.js";import{S as m}from"./share-2-C4sQnRmD.js";import"./preload-helper-Ct5FWWRu.js";const u={title:"Fusion/Data Display/FusionAttachment",component:s,tags:["autodocs"],parameters:{docs:{description:{component:`
The **FusionAttachment** component displays uploaded files (e.g. images, documents, or videos) in a consistent, task-style list item.  
It automatically detects file types based on the file extension and renders the appropriate preview or icon.  
Each attachment has a unique **\`id\`** and emits a **\`click\` event** with that id for use in modals, downloads, or preview actions.

It also supports an optional **actions dropdown** (three-dot menu) for contextual actions such as Edit, Delete, or Share.

---

### Example Usage

\`\`\`vue
<template>
  <FusionAttachment
    id="att_01"
    fileName="Project_Proposal.pdf"
    fileUrl="/files/Project_Proposal.pdf"
    fileSize="2.1 MB"
    timestamp="Today at 2:45 PM"
    userName="Nathan Caldwell"
    userAvatar="https://randomuser.me/api/portraits/men/22.jpg"
    :actions="actions"
    @click="handleAttachmentClick"
  />
</template>

<script setup>
import { SquarePen, Trash2, Share2 } from "@lucide/vue";
import FusionAttachment from "@/components/attachment/FusionAttachment.vue";

const actions = [
  { label: "Edit", icon: SquarePen, onClick: () => console.log("Edit") },
  { label: "Delete", icon: Trash2, onClick: () => console.log("Delete") },
  { label: "Share", icon: Share2, onClick: () => console.log("Share") },
];

function handleAttachmentClick(id) {
  console.log("Attachment clicked:", id);
}
<\/script>
\`\`\`

---

### Actions Pattern

The \`actions\` prop accepts an array of:

\`\`\`ts
{
  label: string;
  icon?: Component;
  onClick?: () => void;
}
\`\`\`

- Actions appear as a three-dot dropdown on hover
- Clicking an action does NOT trigger the attachment click event
- Designed for contextual operations

---

### Notes
- Supports **image previews** for \`.jpg\`, \`.png\`, \`.jpeg\`, \`.gif\`.
- Displays **file icons** for documents like \`.pdf\`, \`.docx\`, \`.csv\`.
- Uses **video icons** for \`.mp4\`, \`.mov\`, and other video formats.
- Emits \`@click(id)\` when the user clicks an attachment.
- Supports contextual \`actions\` dropdown.
- Typically used in CRM notes, project files, or activity feeds.
        `}}},argTypes:{id:{control:"text",description:"Unique identifier for the attachment."},fileName:{control:"text",description:"Name of the attached file."},fileUrl:{control:"text",description:"URL or path of the attachment."},fileSize:{control:"text",description:"Human-readable file size label."},timestamp:{control:"text",description:"When the attachment was added."},userName:{control:"text",description:"Name of the user who uploaded the file."},userAvatar:{control:"text",description:"User avatar URL (defaults to initials if not provided)."},actions:{control:!1,description:"Optional array of contextual dropdown actions. Each action supports label, icon, and onClick."},onClick:{action:"attachmentClicked",description:"Emits when the attachment is clicked (returns the id)."}}},e={name:"Image Attachment",args:{id:1,fileName:"footer-horse.png",fileUrl:"https://placehold.co/200x200.png",fileSize:"170 KB",timestamp:"Oct 17, 2025, 16:35",userName:"John Doe",userAvatar:"https://i.pravatar.cc/40?img=5"}},t={name:"Document Attachment",args:{id:2,fileName:"dnsdumpster.csv",fileUrl:"/downloads/dnsdumpster.csv",fileSize:"3.53 KB",timestamp:"Oct 17, 2025, 16:40",userName:"Sarah Chen",userAvatar:"https://i.pravatar.cc/40?img=12"}},a={name:"Video Attachment",args:{id:3,fileName:"training-footage.mp4",fileUrl:"https://example.com/video.mp4",fileSize:"24 MB",timestamp:"Oct 17, 2025, 17:00",userName:"Michael Ross",userAvatar:"https://i.pravatar.cc/40?img=9"}},n={name:"Clickable Attachment (Event Example)",args:{id:"att_123",fileName:"proposal.pdf",fileUrl:"/files/proposal.pdf",fileSize:"2.1 MB",timestamp:"Oct 17, 2025, 18:00",userName:"Emma Brown",userAvatar:"https://i.pravatar.cc/40?img=13"},parameters:{docs:{description:{story:"Demonstrates the `@click` event — open the **Actions panel** to see the emitted `id` when clicked."}}}},i={name:"Attachment List",render:()=>({components:{FusionAttachment:s},template:`
      <div style="display: flex; flex-direction: column; gap: 0.5rem; max-width: 500px;">
        <FusionAttachment
          id="1"
          fileName="footer-horse.png"
          fileUrl="https://placehold.co/200x200.png"
          fileSize="170 KB"
          timestamp="Oct 17, 2025, 16:35"
          userName="John Doe"
          userAvatar="https://i.pravatar.cc/40?img=5"
          @click="onClick"
        />
        <FusionAttachment
          id="2"
          fileName="dnsdumpster.csv"
          fileUrl="/downloads/dnsdumpster.csv"
          fileSize="3.53 KB"
          timestamp="Oct 17, 2025, 16:40"
          userName="Sarah Chen"
          userAvatar="https://i.pravatar.cc/40?img=12"
          @click="onClick"
        />
        <FusionAttachment
          id="3"
          fileName="training-footage.mp4"
          fileUrl="https://example.com/video.mp4"
          fileSize="24 MB"
          timestamp="Oct 17, 2025, 17:00"
          userName="Michael Ross"
          userAvatar="https://i.pravatar.cc/40?img=9"
          @click="onClick"
        />
      </div>
    `,methods:{onClick(c){console.log("Attachment clicked:",c)}}})},o={name:"Attachment With Actions",args:{id:"att_900",fileName:"design-spec.pdf",fileUrl:"/files/design-spec.pdf",fileSize:"1.9 MB",timestamp:"Oct 18, 2025, 10:15",userName:"Romeo Tumbee",userAvatar:"https://i.pravatar.cc/40?img=21",actions:[{label:"Edit",icon:r,onClick:()=>console.log("Edit clicked")},{label:"Delete",icon:l,onClick:()=>console.log("Delete clicked")},{label:"Share",icon:m,onClick:()=>console.log("Share clicked")}]},parameters:{docs:{description:{story:"Demonstrates contextual actions via the three-dot dropdown menu. Actions do not trigger the main attachment click event."}}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Image Attachment",
  args: {
    id: 1,
    fileName: "footer-horse.png",
    fileUrl: "https://placehold.co/200x200.png",
    fileSize: "170 KB",
    timestamp: "Oct 17, 2025, 16:35",
    userName: "John Doe",
    userAvatar: "https://i.pravatar.cc/40?img=5"
  }
}`,...e.parameters?.docs?.source},description:{story:"Default Example - Image File",...e.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "Document Attachment",
  args: {
    id: 2,
    fileName: "dnsdumpster.csv",
    fileUrl: "/downloads/dnsdumpster.csv",
    fileSize: "3.53 KB",
    timestamp: "Oct 17, 2025, 16:40",
    userName: "Sarah Chen",
    userAvatar: "https://i.pravatar.cc/40?img=12"
  }
}`,...t.parameters?.docs?.source},description:{story:"Document File Example",...t.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "Video Attachment",
  args: {
    id: 3,
    fileName: "training-footage.mp4",
    fileUrl: "https://example.com/video.mp4",
    fileSize: "24 MB",
    timestamp: "Oct 17, 2025, 17:00",
    userName: "Michael Ross",
    userAvatar: "https://i.pravatar.cc/40?img=9"
  }
}`,...a.parameters?.docs?.source},description:{story:"Video File Example",...a.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "Clickable Attachment (Event Example)",
  args: {
    id: "att_123",
    fileName: "proposal.pdf",
    fileUrl: "/files/proposal.pdf",
    fileSize: "2.1 MB",
    timestamp: "Oct 17, 2025, 18:00",
    userName: "Emma Brown",
    userAvatar: "https://i.pravatar.cc/40?img=13"
  },
  parameters: {
    docs: {
      description: {
        story: "Demonstrates the \`@click\` event — open the **Actions panel** to see the emitted \`id\` when clicked."
      }
    }
  }
}`,...n.parameters?.docs?.source},description:{story:"Clickable Interaction Example",...n.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Attachment List",
  render: () => ({
    components: {
      FusionAttachment
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 0.5rem; max-width: 500px;">
        <FusionAttachment
          id="1"
          fileName="footer-horse.png"
          fileUrl="https://placehold.co/200x200.png"
          fileSize="170 KB"
          timestamp="Oct 17, 2025, 16:35"
          userName="John Doe"
          userAvatar="https://i.pravatar.cc/40?img=5"
          @click="onClick"
        />
        <FusionAttachment
          id="2"
          fileName="dnsdumpster.csv"
          fileUrl="/downloads/dnsdumpster.csv"
          fileSize="3.53 KB"
          timestamp="Oct 17, 2025, 16:40"
          userName="Sarah Chen"
          userAvatar="https://i.pravatar.cc/40?img=12"
          @click="onClick"
        />
        <FusionAttachment
          id="3"
          fileName="training-footage.mp4"
          fileUrl="https://example.com/video.mp4"
          fileSize="24 MB"
          timestamp="Oct 17, 2025, 17:00"
          userName="Michael Ross"
          userAvatar="https://i.pravatar.cc/40?img=9"
          @click="onClick"
        />
      </div>
    \`,
    methods: {
      onClick(id: string | number) {
        console.log("Attachment clicked:", id);
      }
    }
  })
}`,...i.parameters?.docs?.source},description:{story:"Multiple Attachments Example",...i.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Attachment With Actions",
  args: {
    id: "att_900",
    fileName: "design-spec.pdf",
    fileUrl: "/files/design-spec.pdf",
    fileSize: "1.9 MB",
    timestamp: "Oct 18, 2025, 10:15",
    userName: "Romeo Tumbee",
    userAvatar: "https://i.pravatar.cc/40?img=21",
    actions: [{
      label: "Edit",
      icon: SquarePen,
      onClick: () => console.log("Edit clicked")
    }, {
      label: "Delete",
      icon: Trash2,
      onClick: () => console.log("Delete clicked")
    }, {
      label: "Share",
      icon: Share2,
      onClick: () => console.log("Share clicked")
    }]
  },
  parameters: {
    docs: {
      description: {
        story: "Demonstrates contextual actions via the three-dot dropdown menu. Actions do not trigger the main attachment click event."
      }
    }
  }
}`,...o.parameters?.docs?.source},description:{story:"Attachment With Actions",...o.parameters?.docs?.description}}};const f=["ImageAttachment","DocumentAttachment","VideoAttachment","ClickableAttachment","AttachmentList","AttachmentWithActions"];export{i as AttachmentList,o as AttachmentWithActions,n as ClickableAttachment,t as DocumentAttachment,e as ImageAttachment,a as VideoAttachment,f as __namedExportsOrder,u as default};
