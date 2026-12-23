import{af as s}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const c={title:"Fusion/Data Display/Kanban",component:s,tags:["autodocs"],argTypes:{columns:{control:"object",description:"List of Kanban columns containing cards (items)."},editMode:{control:"boolean",description:"Toggles between normal and edit mode (column reorder + editing)."},addItemButtonText:{control:"text",description:"Custom text for the add item button at the bottom of each column.",defaultValue:"+ Add Item"},addColumnButtonText:{control:"text",description:"Custom text for the add stage button in edit mode.",defaultValue:"+ Add Stage"}},parameters:{docs:{description:{component:`
The **Kanban** component provides a modular board interface for visualizing stages and items.
It supports:

- **Drag-and-drop cards** between columns  
- **Edit Mode** for reordering columns and editing stage details  
- **Custom button text** for both "Add Item" and "Add Stage" buttons  
- **Custom card body slots** for flexible display  
- **Events** for column/item updates and adding new items  

This component is useful for deal pipelines, project boards, recruitment stages, or any structured workflow.

### Props
| Prop | Type | Default | Description |
|------|------|----------|-------------|
| \`columns\` | \`KanbanColumn[]\` | — | Array of column data including items. |
| \`editMode\` | \`boolean\` | false | Enables editing and reordering of columns. |
| \`addItemButtonText\` | \`string\` | "+ Add Item" | Text for the add-item button at the bottom of each column. |
| \`addColumnButtonText\` | \`string\` | "+ Add Stage" | Text for the add-stage button shown in edit mode. |

### Key Events
| Event | Payload | Description |
|--------|----------|-------------|
| \`update:columns\` | \`KanbanColumn[]\` | Fired when columns are reordered or added. |
| \`update:items\` | \`KanbanColumn[]\` | Fired when cards are moved between columns. |
| \`card-click\` | \`{ item, column }\` | Fired when a card is clicked. |
| \`add-item\` | \`{ column, index }\` | Fired when the user presses the **Add Item** button on a column. |

### Slots
| Slot | Description |
|------|--------------|
| \`#card-body="{ item, column }"\` | Custom content for each card body. |
| \`#edit-column="{ column, index }"\` | Custom editing controls for each column when in edit mode. |

---

#### Example Usage

\`\`\`vue
<Kanban
  :columns="columns"
  :edit-mode="true"
  add-item-button-text="+ Add Deal"
  add-column-button-text="+ Add Stage"
  @update:columns="onUpdateColumns"
  @update:items="onUpdateItems"
  @add-item="onAddItem"
>
  <template #card-body="{ item, column }">
    <div>
      <p>{{ item.title }}</p>
      <small>Stage: {{ column.title }}</small>
    </div>
  </template>
</Kanban>
\`\`\`
        `}}}},m=[{id:"1",title:"New Leads",color:"#60A5FA",position:1,items:[{id:"a1",title:"Lead from Website",position:1},{id:"a2",title:"Referral: John Smith",position:2}]},{id:"2",title:"Contacted",color:"#8B5CF6",position:2,items:[{id:"b1",title:"Agency Deal - Follow up",position:1},{id:"b2",title:"Social Ad Lead",position:2}]},{id:"3",title:"Negotiation",color:"#F59E0B",position:3,items:[{id:"c1",title:"Dean & Co Estate",position:1}]}],d={args:{columns:m,editMode:!1,addItemButtonText:"+ Add Deal",addColumnButtonText:"+ Add Stage"},render:n=>({components:{Kanban:s},setup(){return{args:n,handleUpdateColumns:e=>{console.log("Updated Columns:",e)},handleUpdateItems:e=>{console.log("Items Updated:",e)},handleCardClick:e=>{console.log("Card Clicked:",e)}}},template:`
      <div style="padding: 2rem; background: #f9fafb; min-height: 100vh;">
        <Kanban
          :columns="args.columns"
          :edit-mode="args.editMode"
          :add-item-button-text="args.addItemButtonText"
          :add-column-button-text="args.addColumnButtonText"
          @update:columns="handleUpdateColumns"
          @update:items="handleUpdateItems"
          @card-click="handleCardClick"
        >
          <!-- Custom card body slot -->
          <template #card-body="{ item, column }">
            <div style="font-size: 0.85rem; color: var(--fu-color-text);">
              <p style="margin: 0;">{{ item.title }}</p>
              <small style="color: #6b7280;">Stage: {{ column.title }}</small>
            </div>
          </template>
        </Kanban>
      </div>
    `})},a={args:{columns:m,editMode:!0,addItemButtonText:"+ Add Listing",addColumnButtonText:"+ Add New Stage"},render:n=>({components:{Kanban:s},setup(){return{args:n,handleUpdateColumns:t=>{console.log("Columns reordered:",t.map(e=>e.title))},deleteStage:(t,e)=>{e.splice(t,1),console.log("Stage deleted:",t)}}},template:`
      <div style="padding: 2rem; background: #f3f4f6; min-height: 100vh;">
        <Kanban
          :columns="args.columns"
          :edit-mode="args.editMode"
          :add-item-button-text="args.addItemButtonText"
          :add-column-button-text="args.addColumnButtonText"
          @update:columns="handleUpdateColumns"
        >
          <!-- Custom Edit Column Slot -->
          <template #edit-column="{ column, index }">
            <div style="display:flex; flex-direction:column; gap:0.5rem;">
              <label style="font-size:0.8rem; color:#6b7280;">Stage Name</label>
              <input v-model="column.title" style="padding:0.3rem 0.5rem; border:1px solid #d1d5db; border-radius:4px; font-size:0.85rem;" />

              <label style="font-size:0.8rem; color:#6b7280;">Color</label>
              <input type="color" v-model="column.color" />

              <button
                @click="deleteStage(index, args.columns)"
                style="margin-top:0.5rem; padding:0.3rem 0.5rem; background:#ef4444; color:white; border:none; border-radius:4px; font-size:0.8rem;"
              >
                Delete Stage
              </button>
            </div>
          </template>
        </Kanban>
      </div>
    `})},l={args:{columns:m,editMode:!1,addItemButtonText:"+ Add Deal",addColumnButtonText:"+ Add Stage"},render:n=>({components:{Kanban:s},setup(){return{args:n,handleAddItem:({column:o,index:t})=>{console.log("Add item triggered for column:",o.title,"at index:",t),alert(`Opening modal for stage: ${o.title}`)}}},template:`
      <div style="padding: 2rem; background: #f9fafb;">
        <Kanban
          :columns="args.columns"
          :edit-mode="args.editMode"
          :add-item-button-text="args.addItemButtonText"
          :add-column-button-text="args.addColumnButtonText"
          @add-item="handleAddItem"
        >
          <template #card-body="{ item, column }">
            <div style="font-size: 0.85rem; color: var(--fu-color-text);">
              <p style="margin: 0;"><strong>{{ item.title }}</strong></p>
              <small style="color: #6b7280;">Stage: {{ column.title }}</small>
            </div>
          </template>
        </Kanban>
      </div>
    `})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    columns: sampleColumns,
    editMode: false,
    addItemButtonText: "+ Add Deal",
    addColumnButtonText: "+ Add Stage"
  },
  render: args => ({
    components: {
      Kanban
    },
    setup() {
      const handleUpdateColumns = (cols: KanbanColumn[]) => {
        console.log("Updated Columns:", cols);
      };
      const handleUpdateItems = (cols: KanbanColumn[]) => {
        console.log("Items Updated:", cols);
      };
      const handleCardClick = (payload: any) => {
        console.log("Card Clicked:", payload);
      };
      return {
        args,
        handleUpdateColumns,
        handleUpdateItems,
        handleCardClick
      };
    },
    template: \`
      <div style="padding: 2rem; background: #f9fafb; min-height: 100vh;">
        <Kanban
          :columns="args.columns"
          :edit-mode="args.editMode"
          :add-item-button-text="args.addItemButtonText"
          :add-column-button-text="args.addColumnButtonText"
          @update:columns="handleUpdateColumns"
          @update:items="handleUpdateItems"
          @card-click="handleCardClick"
        >
          <!-- Custom card body slot -->
          <template #card-body="{ item, column }">
            <div style="font-size: 0.85rem; color: var(--fu-color-text);">
              <p style="margin: 0;">{{ item.title }}</p>
              <small style="color: #6b7280;">Stage: {{ column.title }}</small>
            </div>
          </template>
        </Kanban>
      </div>
    \`
  })
}`,...d.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    columns: sampleColumns,
    editMode: true,
    addItemButtonText: "+ Add Listing",
    addColumnButtonText: "+ Add New Stage"
  },
  render: args => ({
    components: {
      Kanban
    },
    setup() {
      const handleUpdateColumns = (cols: KanbanColumn[]) => {
        console.log("Columns reordered:", cols.map(c => c.title));
      };
      const deleteStage = (index: number, cols: KanbanColumn[]) => {
        cols.splice(index, 1);
        console.log("Stage deleted:", index);
      };
      return {
        args,
        handleUpdateColumns,
        deleteStage
      };
    },
    template: \`
      <div style="padding: 2rem; background: #f3f4f6; min-height: 100vh;">
        <Kanban
          :columns="args.columns"
          :edit-mode="args.editMode"
          :add-item-button-text="args.addItemButtonText"
          :add-column-button-text="args.addColumnButtonText"
          @update:columns="handleUpdateColumns"
        >
          <!-- Custom Edit Column Slot -->
          <template #edit-column="{ column, index }">
            <div style="display:flex; flex-direction:column; gap:0.5rem;">
              <label style="font-size:0.8rem; color:#6b7280;">Stage Name</label>
              <input v-model="column.title" style="padding:0.3rem 0.5rem; border:1px solid #d1d5db; border-radius:4px; font-size:0.85rem;" />

              <label style="font-size:0.8rem; color:#6b7280;">Color</label>
              <input type="color" v-model="column.color" />

              <button
                @click="deleteStage(index, args.columns)"
                style="margin-top:0.5rem; padding:0.3rem 0.5rem; background:#ef4444; color:white; border:none; border-radius:4px; font-size:0.8rem;"
              >
                Delete Stage
              </button>
            </div>
          </template>
        </Kanban>
      </div>
    \`
  })
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    columns: sampleColumns,
    editMode: false,
    addItemButtonText: "+ Add Deal",
    addColumnButtonText: "+ Add Stage"
  },
  render: args => ({
    components: {
      Kanban
    },
    setup() {
      const handleAddItem = ({
        column,
        index
      }: any) => {
        console.log("Add item triggered for column:", column.title, "at index:", index);
        alert(\`Opening modal for stage: \${column.title}\`);
      };
      return {
        args,
        handleAddItem
      };
    },
    template: \`
      <div style="padding: 2rem; background: #f9fafb;">
        <Kanban
          :columns="args.columns"
          :edit-mode="args.editMode"
          :add-item-button-text="args.addItemButtonText"
          :add-column-button-text="args.addColumnButtonText"
          @add-item="handleAddItem"
        >
          <template #card-body="{ item, column }">
            <div style="font-size: 0.85rem; color: var(--fu-color-text);">
              <p style="margin: 0;"><strong>{{ item.title }}</strong></p>
              <small style="color: #6b7280;">Stage: {{ column.title }}</small>
            </div>
          </template>
        </Kanban>
      </div>
    \`
  })
}`,...l.parameters?.docs?.source}}};const p=["Default","EditMode","AddItemEvent"];export{l as AddItemEvent,d as Default,a as EditMode,p as __namedExportsOrder,c as default};
