import{ao as g,a6 as y,f,r as l}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const u=e=>"data:image/svg+xml;utf8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240"><ellipse cx="200" cy="205" rx="130" ry="16" fill="rgba(0,0,0,0.08)"/><rect x="130" y="70" width="140" height="110" rx="22" fill="${e}"/><rect x="40" y="30" width="80" height="60" rx="16" fill="${e}" opacity=".7"/><rect x="280" y="30" width="80" height="60" rx="16" fill="${e}" opacity=".7"/><rect x="40" y="150" width="80" height="60" rx="16" fill="${e}" opacity=".7"/><rect x="280" y="150" width="80" height="60" rx="16" fill="${e}" opacity=".7"/></svg>`),k={title:"Fusion/Feedback/FusionOnboardingModal",component:g,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:'\n### **FusionOnboardingModal**\n\nA two-sided modal for "do this next" moments, such as the step right after onboarding where you ask someone to connect their inbox.\n\n- **Main side:** put anything you like in the default slot (a list, a form, buttons). It has an optional `title` and `description` at the top and a `#footer` slot at the bottom.\n- **Panel side:** a coloured side with a small label, a title, some text and a picture. Set it with the `panel` prop. Leave `panel` out to get a plain, single-column modal.\n\n---\n\n#### How to use it\n\n```vue\n<FusionOnboardingModal\n  :isVisible="open"\n  title="Add signals"\n  description="Signals are what Skkido reads to tell which clients need you."\n  :panel="{\n    eyebrow: \'SIGNALS\',\n    title: \'Your tools in. One answer out.\',\n    content: \'Skkido reads the signals from your inbox, then tells you which clients need you today.\',\n    image: \'/illustrations/signals.png\',\n    imageAlt: \'\',\n    bg: \'#E1EAF6\',\n    eyebrowColor: \'#2F5DA8\',\n  }"\n  @close="open = false"\n>\n  <!-- the main side: anything -->\n  <FusionButton text="Connect Gmail" />\n\n  <template #footer>You can disconnect at any time.</template>\n</FusionOnboardingModal>\n```\n\n#### Props\n\n| Prop | Type | Default | What it does |\n|---|---|---|---|\n| `isVisible` | `boolean` | required | Shows or hides the modal. |\n| `title`, `description` | `string` | empty | Heading and intro on the main side. |\n| `panel` | object | none | The coloured side: `eyebrow`, `title`, `content`, `image`, `imageAlt`, `bg`, `color`, `eyebrowColor`. |\n| `panelPosition` | `"right" \\| "left"` | `"right"` | Which side the panel is on. |\n| `imagePosition` | `"bottom" \\| "top"` | `"bottom"` | Picture below the words, or above them. |\n| `size` | `"md" \\| "lg"` | `"lg"` | Width of the modal. |\n| `backdrop` | `"focus" \\| "glass" \\| "plain"` | `"focus"` | The page behind: dimmed and blurred (focus), lightly frosted (glass) or just dark (plain). |\n| `closeOnBackdrop`, `closeOnEscape` | `boolean` | `true` | Close by clicking outside or pressing Esc. |\n\n**Event:** `close`.\n**Slots:** default (main side), `footer` (small print under the main side), `panel` (replaces the whole panel, if you want your own layout).\n\nOn phones the two sides stack, with the panel underneath.\n'}}},argTypes:{panelPosition:{control:"inline-radio",options:["right","left"]},imagePosition:{control:"inline-radio",options:["bottom","top"]},size:{control:"inline-radio",options:["md","lg"]},backdrop:{control:"inline-radio",options:["focus","glass","plain"]}}},p=(e,s)=>"data:image/svg+xml;utf8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="${e}"/><text x="20" y="27" font-family="Arial" font-size="20" font-weight="700" text-anchor="middle" fill="#fff">${s}</text></svg>`),a=(e={})=>s=>({components:{FusionOnboardingModal:g,FusionButton:f,FusionIntegrationRow:y},setup(){const m=l(!0),c=l("available"),r=l(!1);function h(){r.value=!0,setTimeout(()=>{r.value=!1,c.value="connected"},1200)}return{args:{...s,...e},open:m,outlook:c,connecting:r,connectOutlook:h,gmail:p("#D8473C","G"),outlookLogo:p("#2B6CB0","O")}},template:`
    <div style="min-height: 100vh; padding: 2rem">
      <FusionButton text="Open modal" @click="open = true" />
      <FusionOnboardingModal v-bind="args" :isVisible="open" @close="open = false">
        <div role="list">
          <FusionIntegrationRow name="Gmail" description="Email and replies" :image="gmail" status="connected" />
          <FusionIntegrationRow
            name="Outlook"
            description="Email and replies"
            :image="outlookLogo"
            :status="outlook"
            :loading="connecting"
            @connect="connectOutlook"
          />
          <FusionIntegrationRow name="Pipedrive" description="CRM deals" status="coming-soon" />
          <FusionIntegrationRow name="HubSpot" description="CRM contacts" status="coming-soon" />
          <FusionIntegrationRow name="PandaDoc" description="Documents" status="coming-soon" />
        </div>
        <p style="margin: 1.25rem 0 0; font-size: .875rem; opacity: .75">
          Connecting is optional. You choose what to connect, and you can disconnect at any time.
        </p>

        <template #footer>Skkido CRM, proposals, contracts, scheduling, portal and forms are always read automatically.</template>
      </FusionOnboardingModal>
    </div>`}),d={eyebrow:"SIGNALS",title:"Your tools in. One answer out.",content:"Skkido reads the signals from your inbox and the work you do inside it, then tells you which clients need you today.",image:u("#4F86D9"),imageAlt:"",bg:"#E1EAF6",eyebrowColor:"#2F5DA8"},o={args:{title:"Add signals",description:"Gmail is connected. Skkido is reading your recent email to find your clients.",panel:d},render:a()},t={args:{title:"Add signals",description:"Gmail is connected. Skkido is reading your recent email to find your clients.",panel:d,imagePosition:"top"},render:a()},n={args:{title:"Add signals",description:"Gmail is connected. Skkido is reading your recent email to find your clients.",panelPosition:"left",panel:{...d,bg:"#2A0808",color:"#FFFFFF",eyebrowColor:"#FFD37B",image:u("#FFD37B")}},render:a()},i={args:{title:"Add signals",description:"Gmail is connected. Skkido is reading your recent email to find your clients.",size:"md"},render:a()};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Add signals",
    description: "Gmail is connected. Skkido is reading your recent email to find your clients.",
    panel: signalsPanel
  },
  render: render()
}`,...o.parameters?.docs?.source},description:{story:"Picture below the words, panel on the right: the layout from the design.",...o.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Add signals",
    description: "Gmail is connected. Skkido is reading your recent email to find your clients.",
    panel: signalsPanel,
    imagePosition: "top"
  },
  render: render()
}`,...t.parameters?.docs?.source},description:{story:"Picture first, then the words.",...t.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Add signals",
    description: "Gmail is connected. Skkido is reading your recent email to find your clients.",
    panelPosition: "left",
    panel: {
      ...signalsPanel,
      bg: "#2A0808",
      color: "#FFFFFF",
      eyebrowColor: "#FFD37B",
      image: illustration("#FFD37B")
    }
  },
  render: render()
}`,...n.parameters?.docs?.source},description:{story:"A dark panel on the left.",...n.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Add signals",
    description: "Gmail is connected. Skkido is reading your recent email to find your clients.",
    size: "md"
  },
  render: render()
}`,...i.parameters?.docs?.source},description:{story:"No panel: a plain single-column modal.",...i.parameters?.docs?.description}}};const F=["Default","ImageOnTop","DarkPanelOnLeft","WithoutPanel"];export{n as DarkPanelOnLeft,o as Default,t as ImageOnTop,i as WithoutPanel,F as __namedExportsOrder,k as default};
