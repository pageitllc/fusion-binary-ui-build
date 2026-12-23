import{n}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const o={title:"Fusion/Data Display/FusionClientStateCard",component:n,tags:["autodocs"],parameters:{docs:{description:{component:"\n### **FusionClientStateCard**\n\nA row card used in client intelligence lists to show a client's name, which signal\nsources feed it, the specific attention signals read from those sources, and an\noverall status — e.g. the Desk \"Client intelligence\" list.\n\nIt uses **two different kinds of badge**, both backed by `FusionBadge`:\n\n- **`sources`** — neutral, subtle gray pills naming the connected signal sources this\n  client is read from (e.g. `CRM`, `Stripe`, `Gmail`). Rendered next to the name.\n- **`signals`** — colored pills for the specific attention signals those sources\n  produced (e.g. `\"No reply · 14 days\"`, `\"Project stalled\"`). Each can have its own\n  `theme` (a `FusionBadge` themeClass), defaulting to `fu-badge--danger-subtle`.\n\nA separate **`status`** badge (e.g. `\"At risk\"`) is pinned to the right of the card.\n\n---\n\n```vue\n<FusionClientStateCard\n  name=\"Emma Evans\"\n  :sources=\"['CRM', 'Stripe', 'Gmail']\"\n  :signals=\"[\n    { text: 'No reply · 14 days' },\n    { text: 'Invoice overdue · 7 days' },\n    { text: 'Project stalled', theme: 'fu-badge--warning-subtle' },\n  ]\"\n  :status=\"{ text: 'At risk' }\"\n/>\n```\n\n#### Props\n| Prop | Type | Description |\n|------|------|-------------|\n| `name` | `string` | Client/company name. Also used to derive avatar initials. |\n| `initial` | `string?` | Overrides the auto-derived initials. |\n| `avatarBg` / `avatarColor` | `string?` | Avatar circle colors. Defaults to the \"at risk\" pink/red pair — tie these to the client's status. |\n| `sources` | `string[]?` | Connected signal sources, rendered as subtle gray badges. |\n| `signals` | `{ text, theme? }[]?` | Attention signals, rendered as colored badges. |\n| `status` | `{ text, theme? }?` | Overall status badge shown on the right. |\n| `clickable` | `boolean?` | Renders as a button and emits `click` (default `true`). |\n        "}}},argTypes:{name:{control:"text"},sources:{control:"object"},signals:{control:"object"},status:{control:"object"},avatarBg:{control:"color"},avatarColor:{control:"color"}}},e={args:{name:"Emma Evans",sources:["CRM","Stripe","Gmail"],signals:[{text:"No reply · 14 days"},{text:"Invoice overdue · 7 days"},{text:"Project stalled",theme:"fu-badge--warning-subtle"}],status:{text:"At risk"}}},t={args:{name:"Marcus Ltd",avatarBg:"#fef3c7",avatarColor:"#92400e",sources:["CRM","Jira"],signals:[{text:"No activity · 8 days",theme:"fu-badge--warning-subtle"},{text:"Proposal unsigned",theme:"fu-badge--warning-subtle"}],status:{text:"Needs attention",theme:"fu-badge--warning-subtle"}}},a={args:{name:"Brightfield Agency",avatarBg:"#dcfce7",avatarColor:"#166534",sources:["CRM","Gmail","Stripe"],signals:[{text:"All signals healthy",theme:"fu-badge--success"}],status:{text:"Active",theme:"fu-badge--success"}}},s={render:()=>({components:{FusionClientStateCard:n},template:`
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <FusionClientStateCard
          name="Emma Evans"
          :sources="['CRM', 'Stripe', 'Gmail']"
          :signals="[
            { text: 'No reply · 14 days' },
            { text: 'Invoice overdue · 7 days' },
            { text: 'Project stalled', theme: 'fu-badge--warning-subtle' },
          ]"
          :status="{ text: 'At risk' }"
        />
        <FusionClientStateCard
          name="TechSpark Inc"
          :sources="['CRM', 'Stripe', 'Jira']"
          :signals="[
            { text: 'Payment failed' },
            { text: 'No reply · 5 days' },
          ]"
          :status="{ text: 'At risk' }"
        />
        <FusionClientStateCard
          name="Marcus Ltd"
          avatarBg="#fef3c7"
          avatarColor="#92400e"
          :sources="['CRM', 'Jira']"
          :signals="[
            { text: 'No activity · 8 days', theme: 'fu-badge--warning-subtle' },
            { text: 'Proposal unsigned', theme: 'fu-badge--warning-subtle' },
          ]"
          :status="{ text: 'Needs attention', theme: 'fu-badge--warning-subtle' }"
        />
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Emma Evans",
    sources: ["CRM", "Stripe", "Gmail"],
    signals: [{
      text: "No reply · 14 days"
    }, {
      text: "Invoice overdue · 7 days"
    }, {
      text: "Project stalled",
      theme: "fu-badge--warning-subtle"
    }],
    status: {
      text: "At risk"
    }
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Marcus Ltd",
    avatarBg: "#fef3c7",
    avatarColor: "#92400e",
    sources: ["CRM", "Jira"],
    signals: [{
      text: "No activity · 8 days",
      theme: "fu-badge--warning-subtle"
    }, {
      text: "Proposal unsigned",
      theme: "fu-badge--warning-subtle"
    }],
    status: {
      text: "Needs attention",
      theme: "fu-badge--warning-subtle"
    }
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Brightfield Agency",
    avatarBg: "#dcfce7",
    avatarColor: "#166534",
    sources: ["CRM", "Gmail", "Stripe"],
    signals: [{
      text: "All signals healthy",
      theme: "fu-badge--success"
    }],
    status: {
      text: "Active",
      theme: "fu-badge--success"
    }
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionClientStateCard
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <FusionClientStateCard
          name="Emma Evans"
          :sources="['CRM', 'Stripe', 'Gmail']"
          :signals="[
            { text: 'No reply · 14 days' },
            { text: 'Invoice overdue · 7 days' },
            { text: 'Project stalled', theme: 'fu-badge--warning-subtle' },
          ]"
          :status="{ text: 'At risk' }"
        />
        <FusionClientStateCard
          name="TechSpark Inc"
          :sources="['CRM', 'Stripe', 'Jira']"
          :signals="[
            { text: 'Payment failed' },
            { text: 'No reply · 5 days' },
          ]"
          :status="{ text: 'At risk' }"
        />
        <FusionClientStateCard
          name="Marcus Ltd"
          avatarBg="#fef3c7"
          avatarColor="#92400e"
          :sources="['CRM', 'Jira']"
          :signals="[
            { text: 'No activity · 8 days', theme: 'fu-badge--warning-subtle' },
            { text: 'Proposal unsigned', theme: 'fu-badge--warning-subtle' },
          ]"
          :status="{ text: 'Needs attention', theme: 'fu-badge--warning-subtle' }"
        />
      </div>
    \`
  })
}`,...s.parameters?.docs?.source}}};const l=["AtRisk","NeedsAttention","Active","ClientIntelligenceList"];export{a as Active,e as AtRisk,s as ClientIntelligenceList,t as NeedsAttention,l as __namedExportsOrder,o as default};
