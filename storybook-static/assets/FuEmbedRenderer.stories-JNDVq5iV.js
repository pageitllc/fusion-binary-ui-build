import{$ as n,Z as m}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const g=[{day:1,start:"9:00 AM",end:"12:30 PM"},{day:1,start:"2:00 PM",end:"5:00 PM"},{day:2,start:"9:00 AM",end:"12:30 PM"},{day:2,start:"2:00 PM",end:"5:00 PM"},{day:3,start:"9:00 AM",end:"12:30 PM"},{day:3,start:"2:00 PM",end:"5:00 PM"},{day:4,start:"9:00 AM",end:"12:30 PM"},{day:4,start:"2:00 PM",end:"5:00 PM"},{day:5,start:"9:00 AM",end:"12:00 PM"}],p={eventTypeId:"evt_onboarding_001",eventTypeName:"Client Onboarding Call",duration:45,description:"A 45-minute kickoff to align on goals, meet your team, and get things moving.",timezone:"Europe/London",availability:g,slots:[],style:{bgColor:"#ffffff",bgOpacity:100,borderRadius:16,shadow:2,dayShape:"circle",dayColor:"#16a34a"}};function l(e){const{brandColor:c="#16a34a",schedulerProps:u={},extraWidgets:d=[]}=e;return{id:"embed-doc-fixture",meta:{theme:{brandColor:c,accentColor:"#dcfce7",textColor:"#0a0a0a"},presentation:{mode:"embed"},name:"Client Onboarding Call",type:"bookingPage"},pages:[{id:"page-hero",name:"Hero",styles:{backgroundColor:"#0a0a0a"},blocks:[{id:"block-hero",columns:[{width:100,widgets:[{id:"w-hero-title",type:"text",props:{content:"<h1>Client Onboarding Call</h1>"}}]}]}]},{id:"page-scheduler",name:"Book a Time",styles:{backgroundColor:"#ffffff"},blocks:[{id:"block-scheduler",columns:[{width:100,widgets:[{id:"w-scheduler",type:"scheduler",props:{...p,...u}},...d]}]}]}]}}const b={title:"Fusion/Renderers/FuEmbedRenderer",component:n,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:`
The **Embed Renderer** is a constrained view of a full booking-page document.

It walks the entire document JSON — regardless of page, block, or column structure — and surfaces only two widget types:

- **\`scheduler\`** — always rendered first
- **\`question\`** — revealed after the booker confirms a slot

Everything else (text, image, divider, hero sections) is silently ignored. The same document JSON that powers a full scroll/step page can power an iframe embed with zero schema changes.

---

## Staging

| Stage | What's visible |
|-------|---------------|
| \`idle\` | Scheduler only |
| \`slot_confirmed\` | Scheduler + questions + submit |
| \`submitted\` | Success state |

---

## Usage

\`\`\`vue
<FuEmbedRenderer
  :document="docJson"
  @submit="({ slot, answers }) => bookSlot(slot, answers)"
/>
\`\`\`
        `.trim()}}}},o={render:()=>({components:{FuEmbedRenderer:n},setup(){return{doc:l({})}},template:'<FuEmbedRenderer :document="doc" />'})},t={render:()=>({components:{FuEmbedRenderer:n},setup(){return{doc:l({extraWidgets:[{id:"q-name",type:"question",props:{questionType:"short_text",label:"<p><strong>Full name</strong></p>",placeholder:"Jane Smith",required:!0,options:[],value:null,conditions:[],conditionLogic:"all"}},{id:"q-email",type:"question",props:{questionType:"short_text",label:"<p><strong>Email address</strong></p>",placeholder:"jane@example.com",required:!0,options:[],value:null,conditions:[],conditionLogic:"all"}},{id:"q-contact",type:"question",props:{questionType:"single_choice",label:"<p>Would you like a follow-up after the call?</p>",required:!1,options:[{id:"opt-yes",text:"Yes please",order:0},{id:"opt-no",text:"No thanks",order:1}],value:null,conditions:[],conditionLogic:"all"}}]})}},template:'<FuEmbedRenderer :document="doc" />'})},s={render:()=>({components:{FuEmbedRenderer:n},setup(){return{doc:l({extraWidgets:[{id:"q-name",type:"question",props:{questionType:"short_text",label:"<p><strong>Full name</strong></p>",placeholder:"Jane Smith",required:!0,options:[],value:null,conditions:[],conditionLogic:"all"}},{id:"q-followup",type:"question",props:{questionType:"single_choice",label:"<p>Do you want to be contacted after the call?</p>",required:!1,options:[{id:"opt-yes",text:"Yes",order:0},{id:"opt-no",text:"No",order:1}],value:null,conditions:[],conditionLogic:"all"}},{id:"q-followup-date",type:"question",props:{questionType:"date",label:"<p>Best date to follow up?</p>",required:!1,options:[],value:null,conditions:[{id:"cond-001",sourceWidgetId:"q-followup",operator:"equals",value:"opt-yes"}],conditionLogic:"all"}}]})}},template:'<FuEmbedRenderer :document="doc" />'})},r={render:()=>({components:{FuEmbedRenderer:n},setup(){return{doc:{id:"embed-scattered-fixture",meta:{theme:{brandColor:"#6366f1"},presentation:{mode:"embed"},name:"Discovery Call",type:"bookingPage"},pages:[{id:"page-hero",name:"Hero",styles:{backgroundColor:"#0a0a0a"},blocks:[{id:"block-hero",columns:[{width:100,widgets:[{id:"q-company",type:"question",props:{questionType:"short_text",label:"<p><strong>Company name</strong></p>",placeholder:"Acme Ltd",required:!0,options:[],value:null,conditions:[],conditionLogic:"all"}}]}]}]},{id:"page-about",name:"About",styles:{backgroundColor:"#ffffff"},blocks:[{id:"block-about",columns:[{width:50,widgets:[{id:"w-text",type:"text",props:{content:"<p>About section</p>"}}]},{width:50,widgets:[{id:"q-goal",type:"question",props:{questionType:"long_text",label:"<p>What are your main goals for this call?</p>",placeholder:"Tell us what you're hoping to achieve...",required:!1,options:[],value:null,conditions:[],conditionLogic:"all"}}]}]}]},{id:"page-scheduler",name:"Book",styles:{backgroundColor:"#ffffff"},blocks:[{id:"block-scheduler",columns:[{width:100,widgets:[{id:"w-scheduler",type:"scheduler",props:{...p,style:{...p.style,dayColor:"#6366f1"}}},{id:"q-name",type:"question",props:{questionType:"short_text",label:"<p><strong>Your name</strong></p>",placeholder:"Jane Smith",required:!0,options:[],value:null,conditions:[],conditionLogic:"all"}}]}]}]}]}}},template:'<FuEmbedRenderer :document="doc" />'})},i={render:()=>({components:{FuEmbedRenderer:n},setup(){return{doc:l({brandColor:"#6366f1",schedulerProps:{style:{...p.style,dayColor:"#6366f1"}},extraWidgets:[{id:"q-name",type:"question",props:{questionType:"short_text",label:"<p><strong>Full name</strong></p>",placeholder:"Jane Smith",required:!0,options:[],value:null,conditions:[],conditionLogic:"all"}},{id:"q-email",type:"question",props:{questionType:"short_text",label:"<p><strong>Email address</strong></p>",placeholder:"jane@example.com",required:!0,options:[],value:null,conditions:[],conditionLogic:"all"}}]})}},template:'<FuEmbedRenderer :document="doc" />'})},a={render:()=>({components:{FuEmbedRenderer:n},setup(){const e=m({slot:null,answers:{}}),c=l({extraWidgets:[{id:"q-name",type:"question",props:{questionType:"short_text",label:"<p><strong>Full name</strong></p>",placeholder:"Jane Smith",required:!0,options:[],value:null,conditions:[],conditionLogic:"all"}},{id:"q-email",type:"question",props:{questionType:"short_text",label:"<p><strong>Email address</strong></p>",placeholder:"jane@example.com",required:!0,options:[],value:null,conditions:[],conditionLogic:"all"}},{id:"q-notes",type:"question",props:{questionType:"long_text",label:"<p>Anything we should know before the call?</p>",placeholder:"Optional notes...",required:!1,options:[],value:null,conditions:[],conditionLogic:"all"}}]});function u(d){e.slot=d.slot,e.answers=d.answers}return{doc:c,lastPayload:e,onSubmit:u}},template:`
      <div style="display:flex;gap:32px;align-items:flex-start;padding:32px;background:#f8fafc;min-height:100vh;font-family:system-ui,sans-serif;">
        <div style="flex:1;max-width:680px;">
          <FuEmbedRenderer :document="doc" @submit="onSubmit" />
        </div>
        <div style="flex:0 0 320px;position:sticky;top:32px;">
          <div style="background:#0f172a;border-radius:12px;padding:20px;">
            <p style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#475569;margin:0 0 12px;">@submit payload</p>
            <pre style="font-size:12px;color:#38bdf8;margin:0;white-space:pre-wrap;word-break:break-all;">{{ JSON.stringify(lastPayload, null, 2) }}</pre>
          </div>
          <p style="font-size:12px;color:#94a3b8;margin-top:12px;line-height:1.6;">Pick a slot, fill the form, and confirm to see the payload your backend receives.</p>
        </div>
      </div>
    `})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FuEmbedRenderer
    },
    setup() {
      const doc = makeDoc({});
      return {
        doc
      };
    },
    template: \`<FuEmbedRenderer :document="doc" />\`
  })
}`,...o.parameters?.docs?.source},description:{story:`Scheduler only — no question widgets anywhere in the document.
Submit button appears immediately after slot confirm.`,...o.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FuEmbedRenderer
    },
    setup() {
      const doc = makeDoc({
        extraWidgets: [{
          id: "q-name",
          type: "question",
          props: {
            questionType: "short_text",
            label: "<p><strong>Full name</strong></p>",
            placeholder: "Jane Smith",
            required: true,
            options: [],
            value: null,
            conditions: [],
            conditionLogic: "all"
          }
        }, {
          id: "q-email",
          type: "question",
          props: {
            questionType: "short_text",
            label: "<p><strong>Email address</strong></p>",
            placeholder: "jane@example.com",
            required: true,
            options: [],
            value: null,
            conditions: [],
            conditionLogic: "all"
          }
        }, {
          id: "q-contact",
          type: "question",
          props: {
            questionType: "single_choice",
            label: "<p>Would you like a follow-up after the call?</p>",
            required: false,
            options: [{
              id: "opt-yes",
              text: "Yes please",
              order: 0
            }, {
              id: "opt-no",
              text: "No thanks",
              order: 1
            }],
            value: null,
            conditions: [],
            conditionLogic: "all"
          }
        }]
      });
      return {
        doc
      };
    },
    template: \`<FuEmbedRenderer :document="doc" />\`
  })
}`,...t.parameters?.docs?.source},description:{story:"Standard case — name + email required, one optional single choice.",...t.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FuEmbedRenderer
    },
    setup() {
      const doc = makeDoc({
        extraWidgets: [{
          id: "q-name",
          type: "question",
          props: {
            questionType: "short_text",
            label: "<p><strong>Full name</strong></p>",
            placeholder: "Jane Smith",
            required: true,
            options: [],
            value: null,
            conditions: [],
            conditionLogic: "all"
          }
        }, {
          id: "q-followup",
          type: "question",
          props: {
            questionType: "single_choice",
            label: "<p>Do you want to be contacted after the call?</p>",
            required: false,
            options: [{
              id: "opt-yes",
              text: "Yes",
              order: 0
            }, {
              id: "opt-no",
              text: "No",
              order: 1
            }],
            value: null,
            conditions: [],
            conditionLogic: "all"
          }
        }, {
          id: "q-followup-date",
          type: "question",
          props: {
            questionType: "date",
            label: "<p>Best date to follow up?</p>",
            required: false,
            options: [],
            value: null,
            conditions: [{
              id: "cond-001",
              sourceWidgetId: "q-followup",
              operator: "equals",
              value: "opt-yes"
            }],
            conditionLogic: "all"
          }
        }]
      });
      return {
        doc
      };
    },
    template: \`<FuEmbedRenderer :document="doc" />\`
  })
}`,...s.parameters?.docs?.source},description:{story:`Conditional logic — date picker only appears when "Yes" is selected.
Uses the exact same condition schema as the full document renderer.`,...s.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FuEmbedRenderer
    },
    setup() {
      const doc = {
        id: "embed-scattered-fixture",
        meta: {
          theme: {
            brandColor: "#6366f1"
          },
          presentation: {
            mode: "embed"
          },
          name: "Discovery Call",
          type: "bookingPage"
        },
        pages: [{
          id: "page-hero",
          name: "Hero",
          styles: {
            backgroundColor: "#0a0a0a"
          },
          blocks: [{
            id: "block-hero",
            columns: [{
              width: 100,
              widgets: [{
                id: "q-company",
                type: "question",
                props: {
                  questionType: "short_text",
                  label: "<p><strong>Company name</strong></p>",
                  placeholder: "Acme Ltd",
                  required: true,
                  options: [],
                  value: null,
                  conditions: [],
                  conditionLogic: "all"
                }
              }]
            }]
          }]
        }, {
          id: "page-about",
          name: "About",
          styles: {
            backgroundColor: "#ffffff"
          },
          blocks: [{
            id: "block-about",
            columns: [{
              width: 50,
              widgets: [{
                id: "w-text",
                type: "text",
                props: {
                  content: "<p>About section</p>"
                }
              }]
            }, {
              width: 50,
              widgets: [{
                id: "q-goal",
                type: "question",
                props: {
                  questionType: "long_text",
                  label: "<p>What are your main goals for this call?</p>",
                  placeholder: "Tell us what you're hoping to achieve...",
                  required: false,
                  options: [],
                  value: null,
                  conditions: [],
                  conditionLogic: "all"
                }
              }]
            }]
          }]
        }, {
          id: "page-scheduler",
          name: "Book",
          styles: {
            backgroundColor: "#ffffff"
          },
          blocks: [{
            id: "block-scheduler",
            columns: [{
              width: 100,
              widgets: [{
                id: "w-scheduler",
                type: "scheduler",
                props: {
                  ...BASE_SCHEDULER_PROPS,
                  style: {
                    ...BASE_SCHEDULER_PROPS.style,
                    dayColor: "#6366f1"
                  }
                }
              }, {
                id: "q-name",
                type: "question",
                props: {
                  questionType: "short_text",
                  label: "<p><strong>Your name</strong></p>",
                  placeholder: "Jane Smith",
                  required: true,
                  options: [],
                  value: null,
                  conditions: [],
                  conditionLogic: "all"
                }
              }]
            }]
          }]
        }]
      };
      return {
        doc
      };
    },
    template: \`<FuEmbedRenderer :document="doc" />\`
  })
}`,...r.parameters?.docs?.source},description:{story:`Questions scattered across pages — one in the hero, one in an about section,
two after the scheduler. Proves the embed renderer flattens everything
regardless of where the editor user placed the widgets.`,...r.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FuEmbedRenderer
    },
    setup() {
      const doc = makeDoc({
        brandColor: "#6366f1",
        schedulerProps: {
          style: {
            ...BASE_SCHEDULER_PROPS.style,
            dayColor: "#6366f1"
          }
        },
        extraWidgets: [{
          id: "q-name",
          type: "question",
          props: {
            questionType: "short_text",
            label: "<p><strong>Full name</strong></p>",
            placeholder: "Jane Smith",
            required: true,
            options: [],
            value: null,
            conditions: [],
            conditionLogic: "all"
          }
        }, {
          id: "q-email",
          type: "question",
          props: {
            questionType: "short_text",
            label: "<p><strong>Email address</strong></p>",
            placeholder: "jane@example.com",
            required: true,
            options: [],
            value: null,
            conditions: [],
            conditionLogic: "all"
          }
        }]
      });
      return {
        doc
      };
    },
    template: \`<FuEmbedRenderer :document="doc" />\`
  })
}`,...i.parameters?.docs?.source},description:{story:"Indigo brand — verifies brandColor flows to submit button + success state.",...i.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FuEmbedRenderer
    },
    setup() {
      const lastPayload = reactive<{
        slot: any;
        answers: any;
      }>({
        slot: null,
        answers: {}
      });
      const doc = makeDoc({
        extraWidgets: [{
          id: "q-name",
          type: "question",
          props: {
            questionType: "short_text",
            label: "<p><strong>Full name</strong></p>",
            placeholder: "Jane Smith",
            required: true,
            options: [],
            value: null,
            conditions: [],
            conditionLogic: "all"
          }
        }, {
          id: "q-email",
          type: "question",
          props: {
            questionType: "short_text",
            label: "<p><strong>Email address</strong></p>",
            placeholder: "jane@example.com",
            required: true,
            options: [],
            value: null,
            conditions: [],
            conditionLogic: "all"
          }
        }, {
          id: "q-notes",
          type: "question",
          props: {
            questionType: "long_text",
            label: "<p>Anything we should know before the call?</p>",
            placeholder: "Optional notes...",
            required: false,
            options: [],
            value: null,
            conditions: [],
            conditionLogic: "all"
          }
        }]
      });
      function onSubmit(payload: {
        slot: any;
        answers: any;
      }) {
        lastPayload.slot = payload.slot;
        lastPayload.answers = payload.answers;
      }
      return {
        doc,
        lastPayload,
        onSubmit
      };
    },
    template: \`
      <div style="display:flex;gap:32px;align-items:flex-start;padding:32px;background:#f8fafc;min-height:100vh;font-family:system-ui,sans-serif;">
        <div style="flex:1;max-width:680px;">
          <FuEmbedRenderer :document="doc" @submit="onSubmit" />
        </div>
        <div style="flex:0 0 320px;position:sticky;top:32px;">
          <div style="background:#0f172a;border-radius:12px;padding:20px;">
            <p style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#475569;margin:0 0 12px;">@submit payload</p>
            <pre style="font-size:12px;color:#38bdf8;margin:0;white-space:pre-wrap;word-break:break-all;">{{ JSON.stringify(lastPayload, null, 2) }}</pre>
          </div>
          <p style="font-size:12px;color:#94a3b8;margin-top:12px;line-height:1.6;">Pick a slot, fill the form, and confirm to see the payload your backend receives.</p>
        </div>
      </div>
    \`
  })
}`,...a.parameters?.docs?.source},description:{story:`Live payload inspector — pick a slot, fill the form, confirm,
and watch the @submit payload build in the panel on the right.`,...a.parameters?.docs?.description}}};const f=["SchedulerOnly","WithBasicQuestions","WithConditionalQuestion","QuestionsScatteredAcrossPages","IndigoBrand","LivePayloadInspector"];export{i as IndigoBrand,a as LivePayloadInspector,r as QuestionsScatteredAcrossPages,o as SchedulerOnly,t as WithBasicQuestions,s as WithConditionalQuestion,f as __namedExportsOrder,b as default};
