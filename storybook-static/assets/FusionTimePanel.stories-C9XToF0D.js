import{aD as F,aE as m,r as e}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const B={title:"Fusion/Overlays/FusionTimePanel",component:m,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"\nThe time tracker that drops from the top bar. One column, in four parts.\n\n1. **Timer card** on top: the time in large digits, what is being tracked, and a round play or pause button. The card is dark when idle and turns green while running.\n2. **What you are working on**: step 1 picks a budget (a searchable tree of clients and budgets), step 2 picks a task (a searchable tree of task lists and tasks). Then a one-line note and the **Billable** switch.\n3. **Quick lists**: **Recent**, **Pinned** and **Scheduled**, each with a play button to start straight away.\n4. **Footer**: the day and week totals, and a link to the timesheet.\n\nProps:\n\n- `budgetNodes`: clients with budgets under them. Only budgets (rows with no children) can be picked.\n- `v-model:budgetId`, `v-model:taskId`, `v-model:note`, `v-model:billable`.\n- `taskNodes`: a tree of tasks for the chosen budget.\n- `pinned`, `scheduled`, `recent`: `{ id, title, subtitle, initials, color }`.\n- `elapsed` and `running`: the clock and the button state.\n- `todayTotal`, `weekTotal`, `timesheetLabel`: the footer.\n- Events: `start`, `stop`, `pick`, `prev-day`, `next-day`, `today`, `timesheet`, `close`.\n- Slot `entry-footer` adds your own row under the Billable switch (a retainer bar, for example).\n\nOpen it from a **FusionTimerButton**.\n"}}}},a=[{id:"c1",label:"Business ERP (Apple Inc)",children:[{id:"b1",label:"Retainer: November",meta:"14.5 of 20 h"},{id:"b2",label:"Fixed price",meta:"62 of 90 h"},{id:"b3",label:"Not billable",meta:"No budget"}]},{id:"c2",label:"Cloudline Systems",children:[{id:"b4",label:"Ad hoc"},{id:"b5",label:"Admin"}]},{id:"c3",label:"Harbor and Co",children:[{id:"b6",label:"Support hours",meta:"3 of 10 h"}]},{id:"c4",label:"Northwind Coffee",children:[{id:"b7",label:"Website rebuild",meta:"38 of 40 h",metaTone:"danger"}]}],d=[{id:"l1",label:"Front end build",children:[{id:412,label:"#412 Navigation shell",color:"#a975d8"},{id:413,label:"#413 Cashier screen",color:"#3a8be0",children:[{id:414,label:"#414 Payment screen",color:"#3a8be0"},{id:415,label:"#415 Basket",color:"#c9c9c9"}]}]},{id:"l2",label:"Design and architecture",children:[{id:420,label:"#420 Database schema",color:"#3a8be0"},{id:421,label:"#421 API contract",color:"#c9c9c9"}]}],s=[{id:"b4",title:"Ad hoc",subtitle:"Cloudline: Ad hoc budget",initials:"CL",color:"#222244"},{id:"b5",title:"Admin time",subtitle:"Cloudline: Admin",initials:"CL",color:"#222244"},{id:"b1",title:"Retainer: November",subtitle:"Business ERP Development (Cashier APP)",initials:"BE",color:"#3a8be0"},{id:"b2",title:"Fixed price",subtitle:"Business ERP Development (Cashier APP)",initials:"BE",color:"#3a8be0"},{id:"b7",title:"Website rebuild",subtitle:"Northwind Coffee: Website",initials:"NW",color:"#2f7d3b"},{id:"b6",title:"Support hours",subtitle:"Harbor and Co: Support",initials:"HC",color:"#c2417a"}],v=[{id:"b1",title:"Retainer: November",subtitle:"Business ERP Development (Cashier APP)",initials:"BE",color:"#3a8be0"}],I=[{id:"b6",title:"Support hours",subtitle:"Harbor and Co: Support, 15:00",initials:"HC",color:"#c2417a"}],x={todayTotal:"5h 12m",weekTotal:"21h 40m"},r={name:"Nothing chosen yet",args:{dateLabel:"Nov 14",elapsed:"00:00",budgetNodes:a,recent:s}},l={name:"A budget chosen, ready to start",args:{dateLabel:"Nov 14",elapsed:"00:00",budgetNodes:a,budgetId:"b1",taskNodes:d,taskId:414,recent:s,pinned:v,scheduled:I,...x,billableText:"Counts against the November retainer"}},u={name:"Timer running",args:{dateLabel:"Nov 14",elapsed:"00:42:17",running:!0,budgetNodes:a,budgetId:"b1",taskNodes:d,taskId:414,note:"Fixing the card payment flow",recent:s,pinned:v,...x,billableText:"Counts against the November retainer"}},c={name:"Try it: pick, start, stop",render:()=>({components:{FusionTimePanel:m},setup(){const t=e(null),n=e(null),o=e(!1),i=e(0),y=e(""),N=e(!0);let g=null;const f=h=>[Math.floor(h/3600),Math.floor(h%3600/60),h%60].map(P=>String(P).padStart(2,"0")).join(":"),k=e("");function T(){o.value=!0,g=setInterval(()=>i.value++,1e3)}function w(){o.value=!1,g&&clearInterval(g),k.value=`Saved ${f(i.value)} on budget ${t.value}, task ${n.value}`,i.value=0}return{budgetId:t,taskId:n,running:o,secs:i,note:y,billable:N,fmt:f,start:T,stop:w,budgets:a,tasks:d,recent:s,pinned:v,scheduled:I,log:k}},template:`
<div>
  <p style="margin:0 0 12px;font-size:13px">{{ log || 'Pick a budget (left), then a task, then Start.' }}</p>
  <FusionTimePanel
    dateLabel="Nov 14"
    :elapsed="fmt(secs)"
    :running="running"
    :budgetNodes="budgets"
    v-model:budgetId="budgetId"
    :taskNodes="tasks"
    v-model:taskId="taskId"
    v-model:note="note"
    v-model:billable="billable"
    :recent="recent"
    :pinned="pinned"
    :scheduled="scheduled"
    todayTotal="5h 12m"
    weekTotal="21h 40m"
    billableText="Counts against the retainer"
    @pick="budgetId = $event"
    @start="start"
    @stop="stop"
  />
</div>`})},b={name:"Dropping from the timer button",parameters:{layout:"fullscreen"},render:()=>({components:{FusionTimePanel:m,FusionTimerButton:F},setup(){const t=e(!0),n=e("b1"),o=e(414);return{open:t,budgetId:n,taskId:o,budgets:a,tasks:d,recent:s}},template:`
<div style="min-height:700px;background:#f4f4f5">
  <div style="height:56px;background:#240a0a;display:flex;align-items:center;justify-content:flex-end;padding:0 24px;position:relative">
    <FusionTimerButton :expanded="open" @click="open = !open" />
    <div v-if="open" style="position:absolute;right:24px;top:62px;z-index:20;width:440px;max-width:calc(100vw - 48px)">
      <FusionTimePanel
        dateLabel="Nov 14"
        :budgetNodes="budgets"
        v-model:budgetId="budgetId"
        :taskNodes="tasks"
        v-model:taskId="taskId"
        :recent="recent"
        @pick="budgetId = $event"
        @close="open = false"
      />
    </div>
  </div>
</div>`})},p={name:"With a retainer bar under the switch",render:()=>({components:{FusionTimePanel:m},setup(){const t=e("b1"),n=e(414);return{budgetId:t,taskId:n,budgets:a,tasks:d,recent:s}},template:`
<FusionTimePanel dateLabel="Nov 14" :budgetNodes="budgets" v-model:budgetId="budgetId" :taskNodes="tasks" v-model:taskId="taskId" :recent="recent" billableText="Counts against the retainer">
  <template #entry-footer>
    <div style="border:1px solid #ececec;border-radius:10px;padding:10px 12px;font-size:13px">
      <div style="display:flex;justify-content:space-between"><b style="font-weight:500">Retainer: November</b><span>14.5 of 20 h</span></div>
      <div style="height:6px;border-radius:999px;background:#e3e3e5;margin-top:8px;overflow:hidden"><div style="height:100%;width:72.5%;background:#240a0a"></div></div>
    </div>
  </template>
</FusionTimePanel>`})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "Nothing chosen yet",
  args: {
    dateLabel: "Nov 14",
    elapsed: "00:00",
    budgetNodes: budgets,
    recent
  }
}`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "A budget chosen, ready to start",
  args: {
    dateLabel: "Nov 14",
    elapsed: "00:00",
    budgetNodes: budgets,
    budgetId: "b1",
    taskNodes: tasks,
    taskId: 414,
    recent,
    pinned,
    scheduled,
    ...totals,
    billableText: "Counts against the November retainer"
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Timer running",
  args: {
    dateLabel: "Nov 14",
    elapsed: "00:42:17",
    running: true,
    budgetNodes: budgets,
    budgetId: "b1",
    taskNodes: tasks,
    taskId: 414,
    note: "Fixing the card payment flow",
    recent,
    pinned,
    ...totals,
    billableText: "Counts against the November retainer"
  }
}`,...u.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Try it: pick, start, stop",
  render: () => ({
    components: {
      FusionTimePanel
    },
    setup() {
      const budgetId = ref<string | number | null>(null);
      const taskId = ref<string | number | null>(null);
      const running = ref(false);
      const secs = ref(0);
      const note = ref("");
      const billable = ref(true);
      let id: ReturnType<typeof setInterval> | null = null;
      const fmt = (s: number) => [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60].map(n => String(n).padStart(2, "0")).join(":");
      const log = ref("");
      function start() {
        running.value = true;
        id = setInterval(() => secs.value++, 1000);
      }
      function stop() {
        running.value = false;
        if (id) clearInterval(id);
        log.value = \`Saved \${fmt(secs.value)} on budget \${budgetId.value}, task \${taskId.value}\`;
        secs.value = 0;
      }
      return {
        budgetId,
        taskId,
        running,
        secs,
        note,
        billable,
        fmt,
        start,
        stop,
        budgets,
        tasks,
        recent,
        pinned,
        scheduled,
        log
      };
    },
    template: \`
<div>
  <p style="margin:0 0 12px;font-size:13px">{{ log || 'Pick a budget (left), then a task, then Start.' }}</p>
  <FusionTimePanel
    dateLabel="Nov 14"
    :elapsed="fmt(secs)"
    :running="running"
    :budgetNodes="budgets"
    v-model:budgetId="budgetId"
    :taskNodes="tasks"
    v-model:taskId="taskId"
    v-model:note="note"
    v-model:billable="billable"
    :recent="recent"
    :pinned="pinned"
    :scheduled="scheduled"
    todayTotal="5h 12m"
    weekTotal="21h 40m"
    billableText="Counts against the retainer"
    @pick="budgetId = $event"
    @start="start"
    @stop="stop"
  />
</div>\`
  })
}`,...c.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Dropping from the timer button",
  parameters: {
    layout: "fullscreen"
  },
  render: () => ({
    components: {
      FusionTimePanel,
      FusionTimerButton
    },
    setup() {
      const open = ref(true);
      const budgetId = ref<string | number | null>("b1");
      const taskId = ref<string | number | null>(414);
      return {
        open,
        budgetId,
        taskId,
        budgets,
        tasks,
        recent
      };
    },
    template: \`
<div style="min-height:700px;background:#f4f4f5">
  <div style="height:56px;background:#240a0a;display:flex;align-items:center;justify-content:flex-end;padding:0 24px;position:relative">
    <FusionTimerButton :expanded="open" @click="open = !open" />
    <div v-if="open" style="position:absolute;right:24px;top:62px;z-index:20;width:440px;max-width:calc(100vw - 48px)">
      <FusionTimePanel
        dateLabel="Nov 14"
        :budgetNodes="budgets"
        v-model:budgetId="budgetId"
        :taskNodes="tasks"
        v-model:taskId="taskId"
        :recent="recent"
        @pick="budgetId = $event"
        @close="open = false"
      />
    </div>
  </div>
</div>\`
  })
}`,...b.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "With a retainer bar under the switch",
  render: () => ({
    components: {
      FusionTimePanel
    },
    setup() {
      const budgetId = ref<string | number | null>("b1");
      const taskId = ref<string | number | null>(414);
      return {
        budgetId,
        taskId,
        budgets,
        tasks,
        recent
      };
    },
    template: \`
<FusionTimePanel dateLabel="Nov 14" :budgetNodes="budgets" v-model:budgetId="budgetId" :taskNodes="tasks" v-model:taskId="taskId" :recent="recent" billableText="Counts against the retainer">
  <template #entry-footer>
    <div style="border:1px solid #ececec;border-radius:10px;padding:10px 12px;font-size:13px">
      <div style="display:flex;justify-content:space-between"><b style="font-weight:500">Retainer: November</b><span>14.5 of 20 h</span></div>
      <div style="height:6px;border-radius:999px;background:#e3e3e5;margin-top:8px;overflow:hidden"><div style="height:100%;width:72.5%;background:#240a0a"></div></div>
    </div>
  </template>
</FusionTimePanel>\`
  })
}`,...p.parameters?.docs?.source}}};const L=["Empty","Chosen","Running","Interactive","FromTheTopBar","WithRetainer"];export{l as Chosen,r as Empty,b as FromTheTopBar,c as Interactive,u as Running,p as WithRetainer,L as __namedExportsOrder,B as default};
