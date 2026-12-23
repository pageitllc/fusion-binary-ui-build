import{ae as a,ab as s,ac as d}from"./iframe-CyvmX4AN.js";import{S as l}from"./share-2-C4sQnRmD.js";import"./preload-helper-Ct5FWWRu.js";const h={title:"Fusion/Data Display/FusionNoteCard",component:a,tags:["autodocs"],parameters:{docs:{description:{component:`
The **FusionNoteCard** component displays a compact note preview — typically used inside dashboards, project spaces, or collaborative work areas.

It shows a **title**, **short content preview**, and **owner information**.  
A contextual **action dropdown** (Edit, Delete, Share, etc.) appears when hovering.

---

### Features
- Clickable card that emits an **open** event.
- Automatic truncation for long titles and WYSIWYG content.
- Optional dropdown actions for editing, deleting, or sharing notes.
- Smooth hover effects with subtle shadows and transitions.

---

###  Props

| Prop | Type | Default | Description |
|------|------|----------|-------------|
| \`id\` | \`string | number\` | — | Unique identifier for the note. |
| \`title\` | \`string\` | — | Note title (auto-truncated if too long). |
| \`content\` | \`string\` | \`""\` | HTML or text snippet (already sanitized). |
| \`ownerName\` | \`string\` | — | Display name of the note owner. |
| \`ownerAvatar\` | \`string | null\` | \`null\` | Optional avatar image for the owner. |
| \`date\` | \`string\` | — | Relative time or formatted date. |
| \`actions\` | \`{ label: string; icon?: Component; onClick?: () => void }[]\` | \`[]\` | List of dropdown actions. |

---

### Events

| Event | Payload | Description |
|--------|----------|-------------|
| \`open\` | \`{ id: string | number }\` | Fired when a note card is clicked. |

---

###  Example Grid Layout
You can loop multiple note cards in a responsive grid:
\`\`\`vue


<script lang="ts" setup>
const actions = [
  {
    "label": "Edit"
  },
  {
    "label": "Delete"
  },
  {
    "label": "Share"
  }
];
<\/script>

<template>

<div class="fu-note-grid">
<FusionNoteCard :actions="actions" content="<p>Client approved the main design but requested smaller button text and improved spacing for better readability.</p>" date="Yesterday" :id="2" ownerAvatar="https://randomuser.me/api/portraits/women/45.jpg" ownerName="Lara Goodwin" title="UI Feedback – Client Review" />
</div>
  
</template>

\`\`\`
        `}}}},n={render:o=>({components:{FusionNoteCard:a},setup(){return{args:o,handleOpen:i=>{console.log("Note opened:",i)}}},template:`
      <div style="max-width: 280px; margin: auto; padding: 1.5rem;">
        <FusionNoteCard v-bind="args" @open="handleOpen" />
      </div>
    `}),args:{id:1,title:"Project Overview",content:"<p>Quick summary of the ongoing sprint goals and deliverables.</p>",ownerName:"Administrator",date:"2 days ago"},parameters:{docs:{description:{story:"A minimal note card showing title, content preview, author, and date. Clicking anywhere emits the `open` event."}}}},t={render:o=>({components:{FusionNoteCard:a},setup(){return{args:o,handleOpen:e=>console.log("Note opened:",e),handleEdit:e=>console.log("Edit note:",e),handleDelete:e=>console.log("Delete note:",e),handleShare:e=>console.log("Share note:",e)}},template:`
      <div style="max-width: 280px; margin: auto; padding: 1.5rem;">
        <FusionNoteCard v-bind="args" @open="handleOpen" />
      </div>
    `}),args:{id:2,title:"UI Feedback – Client Review",content:"<p>Client approved the main design but requested smaller button text and improved spacing for better readability.</p>",ownerName:"Lara Goodwin",ownerAvatar:"https://randomuser.me/api/portraits/women/45.jpg",date:"Yesterday",actions:[{label:"Edit",icon:s,onClick:()=>console.log("Edit clicked")},{label:"Delete",icon:d,onClick:()=>console.log("Delete clicked")},{label:"Share",icon:l,onClick:()=>console.log("Share clicked")}]},parameters:{docs:{description:{story:"This variant includes an action dropdown for managing the note — useful in admin or team collaboration views."}}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FusionNoteCard
    },
    setup() {
      const handleOpen = (id: number) => {
        console.log("Note opened:", id);
      };
      return {
        args,
        handleOpen
      };
    },
    template: \`
      <div style="max-width: 280px; margin: auto; padding: 1.5rem;">
        <FusionNoteCard v-bind="args" @open="handleOpen" />
      </div>
    \`
  }),
  args: {
    id: 1,
    title: "Project Overview",
    content: "<p>Quick summary of the ongoing sprint goals and deliverables.</p>",
    ownerName: "Administrator",
    date: "2 days ago"
  },
  parameters: {
    docs: {
      description: {
        story: "A minimal note card showing title, content preview, author, and date. Clicking anywhere emits the \`open\` event."
      }
    }
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FusionNoteCard
    },
    setup() {
      const handleOpen = (id: number) => console.log("Note opened:", id);
      const handleEdit = (id: number) => console.log("Edit note:", id);
      const handleDelete = (id: number) => console.log("Delete note:", id);
      const handleShare = (id: number) => console.log("Share note:", id);
      return {
        args,
        handleOpen,
        handleEdit,
        handleDelete,
        handleShare
      };
    },
    template: \`
      <div style="max-width: 280px; margin: auto; padding: 1.5rem;">
        <FusionNoteCard v-bind="args" @open="handleOpen" />
      </div>
    \`
  }),
  args: {
    id: 2,
    title: "UI Feedback – Client Review",
    content: "<p>Client approved the main design but requested smaller button text and improved spacing for better readability.</p>",
    ownerName: "Lara Goodwin",
    ownerAvatar: "https://randomuser.me/api/portraits/women/45.jpg",
    date: "Yesterday",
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
        story: "This variant includes an action dropdown for managing the note — useful in admin or team collaboration views."
      }
    }
  }
}`,...t.parameters?.docs?.source}}};const v=["Default","WithActions"];export{n as Default,t as WithActions,v as __namedExportsOrder,h as default};
