import{b as e}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const c={title:"Fusion/Feedback/FusionAlertBanner",component:e,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:"\n**FusionAlertBanner** renders a stack of alert strips pinned to the bottom of the viewport.\nIt teleports to `<body>` so it floats above all app content without shifting the layout.\n\n---\n\n## Features\n\n- Four types: `trial`, `warning`, `outage`, `info`\n- Stacks upward — multiple alerts appear as rows\n- **Dismissible by default** — user clicks ✕, strip slides out\n- **Non-dismissible** — `dismissible: false` for critical outages that must stay until resolved\n- **Persistent vs session dismissal** — controls whether the user's close is remembered across page loads\n- Optional **CTA button** per alert (link or callback)\n\n---\n\n## Usage\n\n```vue\n<FusionAlertBanner :alerts=\"alerts\" />\n```\n\n```ts\nconst alerts = [\n  {\n    id: 'trial-acme',\n    type: 'trial',\n    message: 'Your trial ends in 7 days.',\n    sub: 'Upgrade to keep your data.',\n    dismissible: true,\n    persistent: false,          // reappears each new browser session\n    cta: { label: 'Upgrade now', href: '/settings/billing' },\n  },\n  {\n    id: 'cms-announcement-1',\n    type: 'info',\n    message: 'Template Studio is now live.',\n    dismissible: true,\n    persistent: true,           // stays dismissed forever (default)\n  },\n  {\n    id: 'cms-outage-1',\n    type: 'outage',\n    message: 'We are experiencing an outage.',\n    dismissible: false,         // user cannot close this at all\n  },\n]\n```\n\n---\n\n## Alert object\n\n| Field | Type | Default | Notes |\n|---|---|---|---|\n| `id` | `string` | — | **Required.** Unique identifier, used as storage key base |\n| `type` | `\"trial\" \\| \"warning\" \\| \"outage\" \\| \"info\"` | — | **Required.** Drives colour scheme |\n| `message` | `string` | — | **Required.** Bold primary line |\n| `sub` | `string` | — | Dimmer secondary line |\n| `dismissible` | `boolean` | `true` | Set `false` for hard outages with no ✕ button |\n| `persistent` | `boolean` | `true` | `true` → `localStorage` (dismissed forever). `false` → `sessionStorage` (dismissed per session — reappears on next load) |\n| `cta` | `{ label, href?, action? }` | — | Button rendered on the right |\n| `storageKey` | `string` | `fu-alert-dismissed-{id}` | Override the storage key |\n\n---\n\n## Persistence behaviour\n\n| Scenario | `persistent` | Result |\n|---|---|---|\n| CMS announcement | `true` (default) | Dismissed once → gone until CMS changes the alert `id` |\n| Trial banner | `false` | Dismissed → hidden for this browser session only. Comes back next time the user opens the app |\n| Hard outage | `dismissible: false` | No ✕ button. Stays until removed from the `alerts` array |\n        "}}}},o={id:"story-trial",type:"trial",message:"Your trial ends in 7 days.",sub:"Upgrade to keep your proposals, templates, and client data.",dismissible:!0,persistent:!1,cta:{label:"Upgrade now",href:"#"}},l={id:"story-warning",type:"warning",message:"Elevated API response times detected.",sub:"Some features may be slower than usual. We're investigating.",dismissible:!0,persistent:!0},d={id:"story-outage",type:"outage",message:"Active service outage — email delivery is down.",sub:"Sent emails are queued and will be delivered when resolved.",dismissible:!1},u={id:"story-info",type:"info",message:"Template Studio is now live.",sub:"Build reusable document templates and export JSON.",dismissible:!0,persistent:!0},s={name:"Trial — session dismiss (persistent: false)",parameters:{docs:{description:{story:"Closing this hides it for the current browser session only. It reappears on the next page load — keeping the upgrade reminder alive without being permanently dismissible."}}},render:()=>({components:{FusionAlertBanner:e},setup(){return{alerts:[o]}},template:'<div style="height:160px;background:#f1f5f9;" /><FusionAlertBanner :alerts="alerts" />'})},t={name:"Warning — persistent dismiss (persistent: true)",parameters:{docs:{description:{story:"Closing this saves the dismissal to localStorage. The alert won't reappear unless the alert's id changes (e.g. a new CMS entry)."}}},render:()=>({components:{FusionAlertBanner:e},setup(){return{alerts:[l]}},template:'<div style="height:160px;background:#f1f5f9;" /><FusionAlertBanner :alerts="alerts" />'})},r={name:"Outage — non-dismissible",parameters:{docs:{description:{story:"No ✕ button. Stays until removed from the alerts array (i.e. when the CMS entry is deactivated or deleted)."}}},render:()=>({components:{FusionAlertBanner:e},setup(){return{alerts:[d]}},template:'<div style="height:160px;background:#f1f5f9;" /><FusionAlertBanner :alerts="alerts" />'})},n={name:"Info alert",render:()=>({components:{FusionAlertBanner:e},setup(){return{alerts:[u]}},template:'<div style="height:160px;background:#f1f5f9;" /><FusionAlertBanner :alerts="alerts" />'})},a={name:"All types stacked",parameters:{docs:{description:{story:"Trial sits on top (most urgent), then warning, outage, info at the bottom."}}},render:()=>({components:{FusionAlertBanner:e},setup(){return{alerts:[o,l,d,u]}},template:'<div style="height:260px;background:#f1f5f9;" /><FusionAlertBanner :alerts="alerts" />'})},i={name:"Trial + service warning",render:()=>({components:{FusionAlertBanner:e},setup(){return{alerts:[o,l]}},template:'<div style="height:200px;background:#f1f5f9;" /><FusionAlertBanner :alerts="alerts" />'})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Trial — session dismiss (persistent: false)",
  parameters: {
    docs: {
      description: {
        story: "Closing this hides it for the current browser session only. It reappears on the next page load — keeping the upgrade reminder alive without being permanently dismissible."
      }
    }
  },
  render: () => ({
    components: {
      FusionAlertBanner
    },
    setup() {
      return {
        alerts: [trialAlert]
      };
    },
    template: \`<div style="height:160px;background:#f1f5f9;" /><FusionAlertBanner :alerts="alerts" />\`
  })
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "Warning — persistent dismiss (persistent: true)",
  parameters: {
    docs: {
      description: {
        story: "Closing this saves the dismissal to localStorage. The alert won't reappear unless the alert's id changes (e.g. a new CMS entry)."
      }
    }
  },
  render: () => ({
    components: {
      FusionAlertBanner
    },
    setup() {
      return {
        alerts: [warningAlert]
      };
    },
    template: \`<div style="height:160px;background:#f1f5f9;" /><FusionAlertBanner :alerts="alerts" />\`
  })
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "Outage — non-dismissible",
  parameters: {
    docs: {
      description: {
        story: "No ✕ button. Stays until removed from the alerts array (i.e. when the CMS entry is deactivated or deleted)."
      }
    }
  },
  render: () => ({
    components: {
      FusionAlertBanner
    },
    setup() {
      return {
        alerts: [outageAlert]
      };
    },
    template: \`<div style="height:160px;background:#f1f5f9;" /><FusionAlertBanner :alerts="alerts" />\`
  })
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "Info alert",
  render: () => ({
    components: {
      FusionAlertBanner
    },
    setup() {
      return {
        alerts: [infoAlert]
      };
    },
    template: \`<div style="height:160px;background:#f1f5f9;" /><FusionAlertBanner :alerts="alerts" />\`
  })
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "All types stacked",
  parameters: {
    docs: {
      description: {
        story: "Trial sits on top (most urgent), then warning, outage, info at the bottom."
      }
    }
  },
  render: () => ({
    components: {
      FusionAlertBanner
    },
    setup() {
      return {
        alerts: [trialAlert, warningAlert, outageAlert, infoAlert]
      };
    },
    template: \`<div style="height:260px;background:#f1f5f9;" /><FusionAlertBanner :alerts="alerts" />\`
  })
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Trial + service warning",
  render: () => ({
    components: {
      FusionAlertBanner
    },
    setup() {
      return {
        alerts: [trialAlert, warningAlert]
      };
    },
    template: \`<div style="height:200px;background:#f1f5f9;" /><FusionAlertBanner :alerts="alerts" />\`
  })
}`,...i.parameters?.docs?.source}}};const g=["TrialSessionDismiss","WarningPersistentDismiss","OutageNonDismissible","InfoOnly","AllStacked","TrialPlusWarning"];export{a as AllStacked,n as InfoOnly,r as OutageNonDismissible,i as TrialPlusWarning,s as TrialSessionDismiss,t as WarningPersistentDismiss,g as __namedExportsOrder,c as default};
