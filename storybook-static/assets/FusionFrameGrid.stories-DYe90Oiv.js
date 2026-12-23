import{a4 as o,r as d,G}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const w={title:"Fusion/Data Display/FusionFrameGrid",component:o,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:'\nA grid of pulled frames, photos or files. You tick the ones you want, and attach any of them to a task from the **Attach to** menu on its card. Nothing is tied to a task by name: attaching is always a choice.\n\n- `items`: each has `id`, `name`, optional `kind` (Desktop, Mobile), `thumbnail` URL, `badge` text and `disabled`.\n- `v-model:selectedIds`: the ticked ones.\n- `attachTargets`: where a frame can go (a task and its subtasks, with `level` for the indent). Shows the **Attach to** menu on each card.\n- `attachSearch`: a search box in that menu. `"auto"` (the default) shows it when there are more than 5 targets.\n- `attachedTo`: which targets each frame is already on. Ticks them in the menu.\n- Emits `attach` with `{ itemId, targetId, attached }`. The page updates its own data.\n- Without a `thumbnail` a plain wireframe is drawn. Use the `thumb` slot for anything else.\n- Double-click a card to emit `open`.\n\n```vue\n<FusionFrameGrid\n  :items="frames"\n  v-model:selectedIds="ticked"\n  :attachTargets="[{ id: \'t1\', label: \'This task\' }, { id: \'t2\', label: \'Hero section\', level: 1 }]"\n  :attachedTo="{ f1: [\'t1\'] }"\n  @attach="({ itemId, targetId, attached }) => save(itemId, targetId, attached)"\n/>\n```\n'}}},argTypes:{columns:{control:{type:"number",min:1,max:6}},selectable:{control:"boolean"},loading:{control:"boolean"}}},c=[{id:"d1",name:"Landing page",kind:"Desktop"},{id:"d2",name:"Landing page",kind:"Mobile"},{id:"d3",name:"Header and navigation",kind:"Desktop"},{id:"d4",name:"Hero section",kind:"Desktop"},{id:"d5",name:"Hero section",kind:"Mobile"},{id:"d6",name:"Sign-up form",kind:"Desktop"},{id:"d7",name:"Footer",kind:"Desktop"},{id:"d8",name:"Icons and colours",kind:"Components",disabled:!0,badge:"Components only, nothing to send",badgeTone:"muted"}],I=[{id:"main",label:"This task: Create wireframes for new landing page"},{id:"header",label:"Header and navigation",level:1},{id:"hero",label:"Hero section",level:1},{id:"hero-copy",label:"Headline and copy",level:2},{id:"signup",label:"Sign-up form",level:1}];function a(t,e){const s=`<svg xmlns='http://www.w3.org/2000/svg' width='320' height='200'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='hsl(${t},55%,62%)'/><stop offset='1' stop-color='hsl(${t+40},60%,38%)'/></linearGradient></defs><rect width='320' height='200' fill='url(#g)'/><circle cx='240' cy='60' r='26' fill='rgba(255,255,255,.55)'/><path d='M0 200 L90 110 L150 160 L210 100 L320 200Z' fill='rgba(0,0,0,.22)'/><text x='14' y='188' font-family='sans-serif' font-size='14' fill='white'>${e}</text></svg>`;return`data:image/svg+xml;utf8,${encodeURIComponent(s)}`}const h={args:{items:c},render:t=>({components:{FusionFrameGrid:o},setup(){const e=d(["d1","d2"]);return{args:t,selected:e}},template:'<div><p style="margin:0 0 12px;font-size:14px">{{ selected.length }} ticked</p><FusionFrameGrid v-bind="args" v-model:selectedIds="selected" /></div>'})},u={name:"Attach a frame to a task or a subtask",render:()=>({components:{FusionFrameGrid:o},setup(){const t=d([]),e=d({d1:["main"],d2:["main"],d3:["header"]}),s=G(()=>c.map(n=>{const r=e.value[n.id]??[],l=I.filter(m=>r.includes(m.id)).map(m=>m.id==="main"?"This task":m.label);return l.length?{...n,badge:`On: ${l.join(", ")}`,badgeTone:"success"}:n}));function i(n){const r=e.value[n.itemId]??[];e.value={...e.value,[n.itemId]:n.attached?[...r,n.targetId]:r.filter(l=>l!==n.targetId)}}return{items:s,selected:t,attached:e,targets:I,onAttach:i}},template:`
<div>
  <p style="margin:0 0 12px;font-size:14px">Open <b>Attach to</b> on any card. Subtasks are indented. A tick means it is already attached there.</p>
  <FusionFrameGrid :items="items" v-model:selectedIds="selected" :attachTargets="targets" :attachedTo="attached" @attach="onAttach" />
</div>`})},p={name:"Attach menu with search (many tasks)",render:()=>({components:{FusionFrameGrid:o},setup(){const t=[{id:"a",label:"Sitemap and page list"},{id:"a1",label:"Home page outline",level:1},{id:"a2",label:"Footer links",level:1},{id:"b",label:"Create wireframes for new landing page"},{id:"b1",label:"Header and navigation",level:1},{id:"b2",label:"Hero section",level:1},{id:"b3",label:"Sign-up form",level:1},{id:"c",label:"Cashier screen"},{id:"c1",label:"Basket",level:1},{id:"c2",label:"Payment screen",level:1}],e=d({});function s(i){const n=e.value[i.itemId]??[];e.value={...e.value,[i.itemId]:i.attached?[...n,i.targetId]:n.filter(r=>r!==i.targetId)}}return{items:c,many:t,attached:e,onAttach:s}},template:`
<div>
  <p style="margin:0 0 12px;font-size:14px">With more than 5 places to attach to, the menu gets a search box. A matching subtask keeps its task above it. Set <code>attachSearch</code> to <code>true</code> or <code>false</code> to force it.</p>
  <FusionFrameGrid :items="items" :attachTargets="many" :attachedTo="attached" @attach="onAttach" />
</div>`})},g={name:"Photos with real thumbnails",args:{columns:4},render:t=>({components:{FusionFrameGrid:o},setup(){const e=[{id:1,name:"IMG_0412",kind:"JPG",thumbnail:a(200,"IMG_0412")},{id:2,name:"IMG_0413",kind:"JPG",thumbnail:a(20,"IMG_0413")},{id:3,name:"IMG_0415",kind:"JPG",thumbnail:a(140,"IMG_0415")},{id:4,name:"IMG_0421",kind:"JPG",thumbnail:a(300,"IMG_0421")},{id:5,name:"IMG_0430",kind:"JPG",thumbnail:a(60,"IMG_0430")},{id:6,name:"IMG_0433",kind:"JPG",thumbnail:a(260,"IMG_0433")},{id:7,name:"IMG_0440",kind:"RAW",thumbnail:a(100,"IMG_0440"),disabled:!0,badge:"RAW can't be shown",badgeTone:"warning"},{id:8,name:"IMG_0442",kind:"JPG",thumbnail:a(340,"IMG_0442")}],s=d([1,3,4]);return{args:t,items:e,selected:s}},template:'<div><p style="margin:0 0 12px;font-size:14px">Ask the client to choose from {{ selected.length }} photos</p><FusionFrameGrid v-bind="args" :items="items" v-model:selectedIds="selected" /></div>'})},b={name:"Browse only, no ticking",args:{items:c,selectable:!1,columns:4}},f={args:{items:[],loading:!0}},v={args:{items:[],emptyText:"No frames yet. Paste a Figma link and press Pull frames."}},k={name:"Two columns (a narrow panel)",args:{items:c.slice(0,4),columns:2},render:t=>({components:{FusionFrameGrid:o},setup:()=>({args:t}),template:'<div style="max-width:380px"><FusionFrameGrid v-bind="args" /></div>'})};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    items: frames
  },
  render: args => ({
    components: {
      FusionFrameGrid
    },
    setup() {
      const selected = ref<(string | number)[]>(["d1", "d2"]);
      return {
        args,
        selected
      };
    },
    template: \`<div><p style="margin:0 0 12px;font-size:14px">{{ selected.length }} ticked</p><FusionFrameGrid v-bind="args" v-model:selectedIds="selected" /></div>\`
  })
}`,...h.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Attach a frame to a task or a subtask",
  render: () => ({
    components: {
      FusionFrameGrid
    },
    setup() {
      const selected = ref<(string | number)[]>([]);
      const attached = ref<Record<string, string[]>>({
        d1: ["main"],
        d2: ["main"],
        d3: ["header"]
      });
      const items = computed<FrameItem[]>(() => frames.map(f => {
        const on = attached.value[f.id as string] ?? [];
        const names = targets.filter(t => on.includes(t.id as string)).map(t => t.id === "main" ? "This task" : t.label);
        return names.length ? {
          ...f,
          badge: \`On: \${names.join(", ")}\`,
          badgeTone: "success" as const
        } : f;
      }));
      function onAttach(p: {
        itemId: string | number;
        targetId: string | number;
        attached: boolean;
      }) {
        const cur = attached.value[p.itemId as string] ?? [];
        attached.value = {
          ...attached.value,
          [p.itemId as string]: p.attached ? [...cur, p.targetId as string] : cur.filter(t => t !== p.targetId)
        };
      }
      return {
        items,
        selected,
        attached,
        targets,
        onAttach
      };
    },
    template: \`
<div>
  <p style="margin:0 0 12px;font-size:14px">Open <b>Attach to</b> on any card. Subtasks are indented. A tick means it is already attached there.</p>
  <FusionFrameGrid :items="items" v-model:selectedIds="selected" :attachTargets="targets" :attachedTo="attached" @attach="onAttach" />
</div>\`
  })
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Attach menu with search (many tasks)",
  render: () => ({
    components: {
      FusionFrameGrid
    },
    setup() {
      const many = [{
        id: "a",
        label: "Sitemap and page list"
      }, {
        id: "a1",
        label: "Home page outline",
        level: 1
      }, {
        id: "a2",
        label: "Footer links",
        level: 1
      }, {
        id: "b",
        label: "Create wireframes for new landing page"
      }, {
        id: "b1",
        label: "Header and navigation",
        level: 1
      }, {
        id: "b2",
        label: "Hero section",
        level: 1
      }, {
        id: "b3",
        label: "Sign-up form",
        level: 1
      }, {
        id: "c",
        label: "Cashier screen"
      }, {
        id: "c1",
        label: "Basket",
        level: 1
      }, {
        id: "c2",
        label: "Payment screen",
        level: 1
      }];
      const attached = ref<Record<string, string[]>>({});
      function onAttach(p: {
        itemId: string | number;
        targetId: string | number;
        attached: boolean;
      }) {
        const cur = attached.value[p.itemId as string] ?? [];
        attached.value = {
          ...attached.value,
          [p.itemId as string]: p.attached ? [...cur, p.targetId as string] : cur.filter(t => t !== p.targetId)
        };
      }
      return {
        items: frames,
        many,
        attached,
        onAttach
      };
    },
    template: \`
<div>
  <p style="margin:0 0 12px;font-size:14px">With more than 5 places to attach to, the menu gets a search box. A matching subtask keeps its task above it. Set <code>attachSearch</code> to <code>true</code> or <code>false</code> to force it.</p>
  <FusionFrameGrid :items="items" :attachTargets="many" :attachedTo="attached" @attach="onAttach" />
</div>\`
  })
}`,...p.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Photos with real thumbnails",
  args: {
    columns: 4
  },
  render: args => ({
    components: {
      FusionFrameGrid
    },
    setup() {
      const items: FrameItem[] = [{
        id: 1,
        name: "IMG_0412",
        kind: "JPG",
        thumbnail: photo(200, "IMG_0412")
      }, {
        id: 2,
        name: "IMG_0413",
        kind: "JPG",
        thumbnail: photo(20, "IMG_0413")
      }, {
        id: 3,
        name: "IMG_0415",
        kind: "JPG",
        thumbnail: photo(140, "IMG_0415")
      }, {
        id: 4,
        name: "IMG_0421",
        kind: "JPG",
        thumbnail: photo(300, "IMG_0421")
      }, {
        id: 5,
        name: "IMG_0430",
        kind: "JPG",
        thumbnail: photo(60, "IMG_0430")
      }, {
        id: 6,
        name: "IMG_0433",
        kind: "JPG",
        thumbnail: photo(260, "IMG_0433")
      }, {
        id: 7,
        name: "IMG_0440",
        kind: "RAW",
        thumbnail: photo(100, "IMG_0440"),
        disabled: true,
        badge: "RAW can't be shown",
        badgeTone: "warning"
      }, {
        id: 8,
        name: "IMG_0442",
        kind: "JPG",
        thumbnail: photo(340, "IMG_0442")
      }];
      const selected = ref<(string | number)[]>([1, 3, 4]);
      return {
        args,
        items,
        selected
      };
    },
    template: \`<div><p style="margin:0 0 12px;font-size:14px">Ask the client to choose from {{ selected.length }} photos</p><FusionFrameGrid v-bind="args" :items="items" v-model:selectedIds="selected" /></div>\`
  })
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Browse only, no ticking",
  args: {
    items: frames,
    selectable: false,
    columns: 4
  }
}`,...b.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    items: [],
    loading: true
  }
}`,...f.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    items: [],
    emptyText: "No frames yet. Paste a Figma link and press Pull frames."
  }
}`,...v.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Two columns (a narrow panel)",
  args: {
    items: frames.slice(0, 4),
    columns: 2
  },
  render: args => ({
    components: {
      FusionFrameGrid
    },
    setup: () => ({
      args
    }),
    template: \`<div style="max-width:380px"><FusionFrameGrid v-bind="args" /></div>\`
  })
}`,...k.parameters?.docs?.source}}};const M=["Default","AttachToATaskOrSubtask","SearchableAttachMenu","Photos","NotSelectable","Loading","Empty","TwoColumns"];export{u as AttachToATaskOrSubtask,h as Default,v as Empty,f as Loading,b as NotSelectable,g as Photos,p as SearchableAttachMenu,k as TwoColumns,M as __namedExportsOrder,w as default};
