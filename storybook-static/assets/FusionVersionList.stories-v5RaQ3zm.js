import{aQ as v,r as f}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const x={title:"Fusion/Data Display/FusionVersionList",component:v,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:'\nThe history of what was sent to a client, newest first. A version is **one send of one task**: v1 is the first send, and after the client asks for changes, the next send is v2.\n\nEach version opens to show three things:\n\n- **Sent**: the task and each subtask, with what was shown and how much of it.\n- **Email**: the subject that went out, with an **Open** link.\n- **Client said**: the client\'s comments for that version, each with a coloured state (To fix, Fixed in v3, Approved).\n\nProps:\n\n- `versions`: `{ id, label, sentText, summary, tag, answer: { text, tone }, sent, email, feedback, feedbackEmpty, compareLabel }`.\n- `v-model:open`: which versions are open. By default the newest is open. `startAllOpen` opens all.\n- Events: `compare` (the compare link), `open-email`.\n- Slot `body` replaces the open content of a version.\n- Tones: `neutral`, `info`, `success`, `warning`, `danger`.\n\n```vue\n<FusionVersionList :versions="versions" @compare="showCompare" @open-email="openEmail" />\n```\n'}}},argTypes:{startAllOpen:{control:"boolean"}}},e={id:1,label:"v1",sentText:"Sent 3 Nov by Romeo Tumbee",summary:"4 frames · First send",answer:{text:"Changes requested",tone:"danger"},sent:[{name:"This task",type:"Figma frames",count:"2 frames"},{name:"Header and navigation",type:"Figma frames",count:"1 frame"},{name:"Hero section",type:"Images",count:"2 images"}],email:{subject:"Ready to check: Create wireframes for new landing page"},feedback:[{text:"Make the sign-up button more prominent",state:"Fixed in v2",tone:"success"},{text:"Sign-up button is still small on mobile",state:"Fixed in v2",tone:"success"}]},n={id:2,label:"v2",sentText:"Sent 10 Nov by Faris Ansari",summary:"4 frames · 2 updated",answer:{text:"Changes requested",tone:"danger"},compareLabel:"Compare with v1",sent:[{name:"This task",type:"Figma frames",count:"2 frames, updated"},{name:"Header and navigation",type:"Figma frames",count:"1 frame"},{name:"Hero section",type:"Images",count:"2 images"}],email:{subject:"Version 2 ready to check: Create wireframes for new landing page"},feedback:[{text:"Button is too close to the edge on mobile",state:"Fixed in v3",tone:"success"}]},t={id:3,label:"v3",tag:"Latest sent",sentText:"Sent 14 Nov by Romeo Tumbee",summary:"4 frames · 1 updated",answer:{text:"Waiting for the client",tone:"info"},compareLabel:"Compare with v2",sent:[{name:"This task",type:"Figma frames",count:"2 frames"},{name:"Header and navigation",type:"Figma frames",count:"1 frame, updated"},{name:"Hero section",type:"Images",count:"2 images"}],email:{subject:"Version 3 ready to check: Create wireframes for new landing page"},feedback:[],feedbackEmpty:"Waiting for the client."},s={name:"Three versions, v3 waiting",args:{versions:[t,n,e]}},o={name:"First send (v1 waiting)",args:{versions:[{...e,tag:"Latest sent",answer:{text:"Waiting for the client",tone:"info"},feedback:[],feedbackEmpty:"Waiting for the client."}]}},a={name:"The client asked for changes",args:{versions:[{...e,tag:"Latest sent",feedback:[{text:"Make the sign-up button more prominent",state:"To fix",tone:"warning"},{text:"Sign-up button is still small on mobile",state:"To fix",tone:"warning"}]}]}},r={name:"Fixed, ready to send as the next version",args:{versions:[{...e,tag:"Latest sent",feedback:[{text:"Make the sign-up button more prominent",state:"Fixed, going in v2",tone:"success"},{text:"Sign-up button is still small on mobile",state:"Fixed, going in v2",tone:"success"}]}]}},i={name:"Approved on the last version",args:{versions:[{...t,answer:{text:"Approved",tone:"success"},feedback:[{text:"Approved this version",state:"Approved",tone:"success"}]},n,e]}},m={name:"Nothing sent yet",args:{versions:[]}},c={args:{versions:[t,n,e],startAllOpen:!0}},p={name:"Controlled open state",render:()=>({components:{FusionVersionList:v},setup(){const l=f([2]),g=f("");return{open:l,log:g,versions:[t,n,e],onCompare:u=>g.value=`compare ${u}`,onEmail:u=>g.value=`open email of ${u}`}},template:`
<div>
  <p style="margin:0 0 10px;font-size:13px">Open: {{ open.join(', ') || 'none' }} · {{ log }}</p>
  <FusionVersionList :versions="versions" v-model:open="open" @compare="onCompare" @open-email="onEmail" />
</div>`})},d={name:"Your own content when a version opens",args:{versions:[t,n]},render:l=>({components:{FusionVersionList:v},setup:()=>({args:l}),template:`
<FusionVersionList v-bind="args">
  <template #body="{ version }">
    <div style="grid-column:1 / -1;font-size:13px">Anything can go here for <b>{{ version.label }}</b>: a side by side compare, a download, a file list.</div>
  </template>
</FusionVersionList>`})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Three versions, v3 waiting",
  args: {
    versions: [v3Waiting, v2, v1]
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "First send (v1 waiting)",
  args: {
    versions: [{
      ...v1,
      tag: "Latest sent",
      answer: {
        text: "Waiting for the client",
        tone: "info"
      },
      feedback: [],
      feedbackEmpty: "Waiting for the client."
    }]
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "The client asked for changes",
  args: {
    versions: [{
      ...v1,
      tag: "Latest sent",
      feedback: [{
        text: "Make the sign-up button more prominent",
        state: "To fix",
        tone: "warning"
      }, {
        text: "Sign-up button is still small on mobile",
        state: "To fix",
        tone: "warning"
      }]
    }]
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "Fixed, ready to send as the next version",
  args: {
    versions: [{
      ...v1,
      tag: "Latest sent",
      feedback: [{
        text: "Make the sign-up button more prominent",
        state: "Fixed, going in v2",
        tone: "success"
      }, {
        text: "Sign-up button is still small on mobile",
        state: "Fixed, going in v2",
        tone: "success"
      }]
    }]
  }
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Approved on the last version",
  args: {
    versions: [{
      ...v3Waiting,
      answer: {
        text: "Approved",
        tone: "success"
      },
      feedback: [{
        text: "Approved this version",
        state: "Approved",
        tone: "success"
      }]
    }, v2, v1]
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Nothing sent yet",
  args: {
    versions: []
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    versions: [v3Waiting, v2, v1],
    startAllOpen: true
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Controlled open state",
  render: () => ({
    components: {
      FusionVersionList
    },
    setup() {
      const open = ref<(string | number)[]>([2]);
      const log = ref("");
      return {
        open,
        log,
        versions: [v3Waiting, v2, v1],
        onCompare: (id: string | number) => log.value = \`compare \${id}\`,
        onEmail: (id: string | number) => log.value = \`open email of \${id}\`
      };
    },
    template: \`
<div>
  <p style="margin:0 0 10px;font-size:13px">Open: {{ open.join(', ') || 'none' }} · {{ log }}</p>
  <FusionVersionList :versions="versions" v-model:open="open" @compare="onCompare" @open-email="onEmail" />
</div>\`
  })
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Your own content when a version opens",
  args: {
    versions: [v3Waiting, v2]
  },
  render: args => ({
    components: {
      FusionVersionList
    },
    setup: () => ({
      args
    }),
    template: \`
<FusionVersionList v-bind="args">
  <template #body="{ version }">
    <div style="grid-column:1 / -1;font-size:13px">Anything can go here for <b>{{ version.label }}</b>: a side by side compare, a download, a file list.</div>
  </template>
</FusionVersionList>\`
  })
}`,...d.parameters?.docs?.source}}};const y=["Default","FirstSend","ChangesRequested","FixedReadyForNext","Approved","NothingSent","AllOpen","Controlled","CustomBody"];export{c as AllOpen,i as Approved,a as ChangesRequested,p as Controlled,d as CustomBody,s as Default,o as FirstSend,r as FixedReadyForNext,m as NothingSent,y as __namedExportsOrder,x as default};
