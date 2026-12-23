import{D as t}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const a=[{id:"1",name:"Alice Johnson",email:"alice@acme.com",role:"signer",color:"#4362FF",field_values:{}},{id:"2",name:"Bob Martinez",email:"bob@vendor.com",role:"reviewer",color:"#10b981",field_values:{}}],e={meta:{type:"contract",name:"Service Agreement",pageLayout:{pageSize:"a4",orientation:"portrait"},theme:{brandColor:"#4362FF",accentColor:"#E0E7FF",textColor:"#111827"}},pages:[{id:"page-1",styles:{backgroundColor:"#ffffff"},fields:[{id:"f1",type:"signature",recipientId:"1",x:.05,y:.78,width:.38,height:.06,required:!0,placeholder:"Sign here"},{id:"f2",type:"date",recipientId:"1",x:.55,y:.78,width:.2,height:.04,required:!0,placeholder:"Date"},{id:"f3",type:"text",recipientId:"1",x:.05,y:.86,width:.38,height:.04,required:!1,placeholder:"Full name"}],blocks:[{id:"b1",paddingTop:40,paddingBottom:20,columns:[{width:100,widgets:[{id:"w1",type:"text",props:{content:'<h1 style="text-align:center;font-size:24px;font-weight:700;margin-bottom:8px">SERVICE AGREEMENT</h1><p style="text-align:center;color:#6b7280;font-size:13px">Effective Date: January 1, 2026</p>'}}]}]},{id:"b2",paddingTop:16,paddingBottom:8,columns:[{width:100,widgets:[{id:"w2",type:"text",props:{content:"<p>This Service Agreement (<strong>&ldquo;Agreement&rdquo;</strong>) is entered into by and between <strong>Acme Corp</strong> (<strong>&ldquo;Client&rdquo;</strong>) and <strong>Vendor LLC</strong> (<strong>&ldquo;Service Provider&rdquo;</strong>), collectively referred to as the <strong>&ldquo;Parties&rdquo;</strong>.</p>"}}]}]},{id:"b3",paddingTop:16,paddingBottom:8,columns:[{width:100,widgets:[{id:"w3",type:"text",props:{content:'<h2 style="font-size:16px;font-weight:700;margin-bottom:8px">1. Scope of Services</h2><p>Service Provider agrees to deliver software development and consulting services as outlined in Schedule A attached hereto. All deliverables shall meet the acceptance criteria defined therein and be delivered on the timelines agreed upon in writing by both Parties.</p>'}}]}]},{id:"b4",paddingTop:8,paddingBottom:8,columns:[{width:100,widgets:[{id:"w4",type:"text",props:{content:'<h2 style="font-size:16px;font-weight:700;margin-bottom:8px">2. Payment Terms</h2><p>Client shall pay Service Provider the fees set forth in Schedule B within thirty (30) days of receipt of each invoice. Late payments shall accrue interest at 1.5% per month on the outstanding balance.</p>'}}]}]},{id:"b5",paddingTop:8,paddingBottom:8,columns:[{width:100,widgets:[{id:"w5",type:"text",props:{content:`<h2 style="font-size:16px;font-weight:700;margin-bottom:8px">3. Confidentiality</h2><p>Each Party agrees to keep the other Party's Confidential Information strictly confidential and not to disclose it to any third party without prior written consent. This obligation survives termination of this Agreement for a period of three (3) years.</p>`}}]}]},{id:"b6",paddingTop:8,paddingBottom:8,columns:[{width:100,widgets:[{id:"w6",type:"text",props:{content:`<h2 style="font-size:16px;font-weight:700;margin-bottom:8px">4. Term &amp; Termination</h2><p>This Agreement shall commence on the Effective Date and continue for twelve (12) months, unless earlier terminated. Either Party may terminate this Agreement upon thirty (30) days's written notice if the other Party materially breaches any provision and fails to cure such breach within fifteen (15) days after receiving written notice thereof.</p>`}}]}]},{id:"b7",paddingTop:8,paddingBottom:8,columns:[{width:100,widgets:[{id:"w7",type:"text",props:{content:'<h2 style="font-size:16px;font-weight:700;margin-bottom:8px">5. Governing Law</h2><p>This Agreement shall be governed by and construed in accordance with the laws of the State of Delaware, without regard to its conflict of law principles.</p>'}}]}]},{id:"b8",paddingTop:32,paddingBottom:8,columns:[{width:50,widgets:[{id:"w8a",type:"text",props:{content:'<p><strong>CLIENT</strong><br/>Acme Corp</p><br/><br/><br/><p style="border-top:1px solid #d1d5db;padding-top:6px;font-size:12px;color:#6b7280">Authorised Signature</p>'}}]},{width:50,widgets:[{id:"w8b",type:"text",props:{content:'<p><strong>SERVICE PROVIDER</strong><br/>Vendor LLC</p><br/><br/><br/><p style="border-top:1px solid #d1d5db;padding-top:6px;font-size:12px;color:#6b7280">Authorised Signature</p>'}}]}]}]}]},m={title:"Fusion/Document/DocumentViewerShell",component:t,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:`
**DocumentViewerShell** is a full-screen contract viewer used for e-signing workflows.

It combines a fixed header, collapsible page thumbnail sidebar, scrollable main document area,
a required-fields progress bar (Start → auto-advance), and a Finish bar that unlocks once
all required fields are filled.

### Props

| Prop | Type | Description |
|------|------|-------------|
| \`document\` | Object | Document JSON with pages, blocks, widgets, fields and meta |
| \`recipient\` | Object | The active signer (id, name, email, role, color, field_values) |
| \`recipients\` | Array | All recipients — used for field colour assignment |
| \`title\` | String | Document title shown in the header |
| \`author\` | String | Author name shown below the title |
| \`readOnly\` | Boolean | Hides the Finish bar and disables all field inputs |
| \`notice\` | Object | \`{ variant: 'info'|'success'|'error', text }\` — lifecycle message bar |

### Events

| Event | Payload | Description |
|-------|---------|-------------|
| \`finish\` | capturedFields[] | Emitted when the signer clicks Finish |
| \`decline\` | — | Emitted from the More Actions drawer |
| \`download\` | — | Emitted from the More Actions drawer |
        `}}}},i={name:"Signing — Active",render:()=>({components:{DocumentViewerShell:t},setup(){function c(d){alert("Finished! "+d.length+" field(s) captured.")}return{onFinish:c,DOCUMENT:e,RECIPIENTS:a}},template:`
      <DocumentViewerShell
        :document="DOCUMENT"
        :recipient="RECIPIENTS[0]"
        :recipients="RECIPIENTS"
        title="Service Agreement"
        author="Skkido Legal"
        @finish="onFinish"
        @decline="() => alert('Declined')"
        @download="() => alert('Download triggered')"
      />
    `})},n={name:"Read-Only (Reviewer)",render:()=>({components:{DocumentViewerShell:t},setup(){return{DOCUMENT:e,RECIPIENTS:a}},template:`
      <DocumentViewerShell
        :document="DOCUMENT"
        :recipient="RECIPIENTS[1]"
        :recipients="RECIPIENTS"
        title="Service Agreement"
        author="Skkido Legal"
        :read-only="true"
      />
    `})},r={name:"Notice — Accepted",render:()=>({components:{DocumentViewerShell:t},setup(){return{DOCUMENT:e,RECIPIENTS:a,notice:{variant:"success",text:"This contract has been signed and accepted by all parties."}}},template:`
      <DocumentViewerShell
        :document="DOCUMENT"
        :recipient="RECIPIENTS[0]"
        :recipients="RECIPIENTS"
        title="Service Agreement"
        author="Skkido Legal"
        :read-only="true"
        :notice="notice"
      />
    `})},o={name:"Notice — Declined",render:()=>({components:{DocumentViewerShell:t},setup(){return{DOCUMENT:e,RECIPIENTS:a,notice:{variant:"error",text:"This contract was declined. Please contact the sender for next steps."}}},template:`
      <DocumentViewerShell
        :document="DOCUMENT"
        :recipient="RECIPIENTS[0]"
        :recipients="RECIPIENTS"
        title="Service Agreement"
        author="Skkido Legal"
        :read-only="true"
        :notice="notice"
      />
    `})},s={name:"No Fields (Content Only)",render:()=>({components:{DocumentViewerShell:t},setup(){return{docNoFields:Object.assign({},e,{pages:e.pages.map(function(d){return Object.assign({},d,{fields:[]})})}),RECIPIENTS:a}},template:`
      <DocumentViewerShell
        :document="docNoFields"
        :recipient="RECIPIENTS[0]"
        :recipients="RECIPIENTS"
        title="Service Agreement"
        author="Skkido Legal"
        @finish="() => alert('Finished!')"
      />
    `})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Signing — Active',
  render: () => ({
    components: {
      DocumentViewerShell
    },
    setup() {
      function onFinish(fields: unknown[]) {
        alert('Finished! ' + fields.length + ' field(s) captured.');
      }
      return {
        onFinish,
        DOCUMENT,
        RECIPIENTS
      };
    },
    template: \`
      <DocumentViewerShell
        :document="DOCUMENT"
        :recipient="RECIPIENTS[0]"
        :recipients="RECIPIENTS"
        title="Service Agreement"
        author="Skkido Legal"
        @finish="onFinish"
        @decline="() => alert('Declined')"
        @download="() => alert('Download triggered')"
      />
    \`
  })
}`,...i.parameters?.docs?.source},description:{story:`Active signing — required bar visible, Start auto-advances through fields,
 Finish disabled until all required fields are filled.`,...i.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Read-Only (Reviewer)',
  render: () => ({
    components: {
      DocumentViewerShell
    },
    setup() {
      return {
        DOCUMENT,
        RECIPIENTS
      };
    },
    template: \`
      <DocumentViewerShell
        :document="DOCUMENT"
        :recipient="RECIPIENTS[1]"
        :recipients="RECIPIENTS"
        title="Service Agreement"
        author="Skkido Legal"
        :read-only="true"
      />
    \`
  })
}`,...n.parameters?.docs?.source},description:{story:"Read-only reviewer view — no Finish bar, fields non-interactive.",...n.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Notice — Accepted',
  render: () => ({
    components: {
      DocumentViewerShell
    },
    setup() {
      const notice = {
        variant: 'success',
        text: 'This contract has been signed and accepted by all parties.'
      };
      return {
        DOCUMENT,
        RECIPIENTS,
        notice
      };
    },
    template: \`
      <DocumentViewerShell
        :document="DOCUMENT"
        :recipient="RECIPIENTS[0]"
        :recipients="RECIPIENTS"
        title="Service Agreement"
        author="Skkido Legal"
        :read-only="true"
        :notice="notice"
      />
    \`
  })
}`,...r.parameters?.docs?.source},description:{story:"Accepted — green lifecycle notice replaces the required-fields bar.",...r.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Notice — Declined',
  render: () => ({
    components: {
      DocumentViewerShell
    },
    setup() {
      const notice = {
        variant: 'error',
        text: 'This contract was declined. Please contact the sender for next steps.'
      };
      return {
        DOCUMENT,
        RECIPIENTS,
        notice
      };
    },
    template: \`
      <DocumentViewerShell
        :document="DOCUMENT"
        :recipient="RECIPIENTS[0]"
        :recipients="RECIPIENTS"
        title="Service Agreement"
        author="Skkido Legal"
        :read-only="true"
        :notice="notice"
      />
    \`
  })
}`,...o.parameters?.docs?.source},description:{story:"Declined — red lifecycle notice.",...o.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'No Fields (Content Only)',
  render: () => ({
    components: {
      DocumentViewerShell
    },
    setup() {
      const docNoFields = Object.assign({}, DOCUMENT, {
        pages: DOCUMENT.pages.map(function (p) {
          return Object.assign({}, p, {
            fields: []
          });
        })
      });
      return {
        docNoFields,
        RECIPIENTS
      };
    },
    template: \`
      <DocumentViewerShell
        :document="docNoFields"
        :recipient="RECIPIENTS[0]"
        :recipients="RECIPIENTS"
        title="Service Agreement"
        author="Skkido Legal"
        @finish="() => alert('Finished!')"
      />
    \`
  })
}`,...s.parameters?.docs?.source},description:{story:"No fields — plain content viewer, Finish immediately enabled.",...s.parameters?.docs?.description}}};const h=["SigningActive","ReadOnly","Accepted","Declined","NoFields"];export{r as Accepted,o as Declined,s as NoFields,n as ReadOnly,i as SigningActive,h as __namedExportsOrder,m as default};
