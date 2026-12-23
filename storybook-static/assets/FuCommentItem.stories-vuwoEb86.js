import{v as n}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const i={title:"Fusion/Data display/FuCommentItem",component:n,tags:["autodocs"],parameters:{docs:{description:{component:'\n**FuCommentItem** shows one note, comment or reply: avatar, author, time ("Today, 14:20"), an actions menu (Pin / Edit / Delete), and the rich-text body. Use it with **FuTextComposer** so writing and reading look the same in every Skkido app.\n\nThe body is run through `sanitizeHtml` before it is shown.\n\n### Item shape\n`{ id, body (HTML), body_text, creator: { name, avatar? }, created_at, is_edited?, edited_at?, is_pinned?, attachments?, can: { edit, delete, pin, reply } }`\n\nOnly the actions in `can` are offered. Events: `edit`, `delete`, `pin`, `reply` (each with the item).\n\n### Variants\n`note` (tinted like a sticky note), `comment`, `reply`.\n        '}}},argTypes:{variant:{control:"select",options:["note","comment","reply"]}}},o={id:1,body:"<p>Spoke to them today. <strong>Renewal looks fine</strong>, follow up next week.</p>",body_text:"Spoke to them today. Renewal looks fine, follow up next week.",creator:{name:"Jane Doe"},created_at:new Date().toISOString(),can:{edit:!0,delete:!0}},e={args:{item:o,variant:"note"}},t={args:{item:o,variant:"comment"}},a={args:{item:{...o,is_edited:!0,edited_at:o.created_at},variant:"note"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    item,
    variant: "note"
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    item,
    variant: "comment"
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    item: {
      ...item,
      is_edited: true,
      edited_at: item.created_at
    },
    variant: "note"
  }
}`,...a.parameters?.docs?.source}}};const m=["Note","Comment","Edited"];export{t as Comment,a as Edited,e as Note,m as __namedExportsOrder,i as default};
