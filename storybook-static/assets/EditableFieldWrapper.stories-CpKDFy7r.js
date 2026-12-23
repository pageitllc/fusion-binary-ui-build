import{I as u,r as t,f as c,d as W,J as m,K as T,F as y,L as g}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const R={title:"Fusion/Forms/EditableFieldWrapper",component:u,tags:["autodocs"],parameters:{docs:{description:{component:`
# EditableFieldWrapper

A lightweight wrapper that manages **edit visibility only**.

It does **not** validate, save, or transform values — the parent owns all state.

---

## How it works

\`\`\`
┌──────────────────────────────────────────┐
│  EditableFieldWrapper                    │
│                                          │
│  #read   → what the user sees normally   │
│  #edit   → shown when editing            │
│  #actions → Save / Cancel buttons        │
└──────────────────────────────────────────┘
\`\`\`

1. User clicks the field → wrapper switches to edit mode
2. User types into the input → local draft value updates
3. User clicks **Save** → parent copies draft → real value → closes editor
4. User clicks **Cancel** → editor closes, nothing changes

---

## Two modes

| Mode | When to use |
|---|---|
| \`inline\` | Form fields, detail panels, profile pages |
| \`teleport\` | Table cells, compact lists — editor floats above the page |

---

## Closing the editor

The wrapper listens for a global DOM event. Call this from Save/Cancel:

\`\`\`ts
document.dispatchEvent(new CustomEvent("ew-close"));
\`\`\`

---

## Outside click and dropdowns

Autocomplete, Select, and Datepicker menus render **outside** the wrapper DOM tree.
This can accidentally close the editor when the user clicks a dropdown option.

Fix: disable outside-click handling whenever the edit slot contains a dropdown:

\`\`\`vue
<EditableFieldWrapper :disableOutsideClose="true" />
\`\`\`

Use this whenever \`#edit\` contains:
- \`FusionAutocomplete\`
- \`FusionSelect\` / \`FusionDropdown\`
- \`FusionDatepicker\`
- Any teleported overlay

---

## Available input types in \`#edit\`

| Component | Use for |
|---|---|
| \`FusionTextInput\` | Single-line text — names, emails, titles |
| \`FusionTextArea\` | Multi-line text — descriptions, notes, messages |
| \`FusionAutocomplete\` | Searchable dropdowns — roles, tags, assignees |
| \`FusionDatepicker\` | Date fields (use \`disableOutsideClose\`) |

---

## Avatar on the read view

\`EditableDisplayField\` supports an optional avatar to the left of the text.

| Scenario | Props |
|---|---|
| Photo | \`avatarSrc\` |
| Initials only | \`avatarName\` |
| Photo + initials fallback *(recommended)* | \`avatarSrc\` + \`avatarName\` |
        `}}}};function l(){document.dispatchEvent(new CustomEvent("ew-close"))}const v={name:"Inline / Text Input",parameters:{docs:{description:{story:`
**When to use:** Single-line fields like name, email, title, phone number.

The \`#edit\` slot receives a reactive \`model\` object via slot props.
Bind your input to \`model\` — it holds a safe clone of \`modelValue\`.
When the user saves, pass \`model\` back to the parent to commit.

\`\`\`vue
<EditableFieldWrapper ref="wrapperRef" v-model="fullName">
  <template #read>
    <EditableDisplayField
      label="Full Name"
      :text="fullName"
      variant="ghost"
      @edit="wrapperRef.startEditing()"
    />
  </template>

  <template #edit="{ model }">
    <FusionTextInput v-model="model" label="Full Name" formWrapperWidth="100%" />
  </template>

  <template #actions="{ model }">
    <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
    <FusionButton text="Save" variant="solid" @click="save(model)" />
  </template>
</EditableFieldWrapper>
\`\`\`
        `}}},render(){const e=t("John Carter"),n=t(null);function a(i){e.value=i,l()}return{components:{EditableFieldWrapper:u,EditableDisplayField:m,FusionTextInput:y,FusionButton:c},setup(){return{fullName:e,wrapperRef:n,save:a,closeEditor:l}},template:`
      <div style="max-width:380px;padding:20px;">
        <EditableFieldWrapper ref="wrapperRef" v-model="fullName">
          <template #read>
            <EditableDisplayField label="Full Name" :text="fullName" variant="ghost" @edit="wrapperRef.startEditing()" />
          </template>
          <template #edit="{ model }">
            <FusionTextInput v-model="model" label="Full Name" formWrapperWidth="100%" />
          </template>
          <template #actions="{ model }">
            <div style="display:flex;justify-content:flex-end;gap:8px;">
              <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
              <FusionButton text="Save" variant="solid" @click="save(model)" />
            </div>
          </template>
        </EditableFieldWrapper>
      </div>
      `}}},f={name:"Inline / Text Area",parameters:{docs:{description:{story:`
**When to use:** Multi-line fields — descriptions, notes, bios, messages, comments.

Swap \`FusionTextInput\` for \`FusionTextArea\` in the \`#edit\` slot.
Everything else is identical.

\`\`\`vue
<EditableFieldWrapper ref="wrapperRef" v-model="description">
  <template #read>
    <EditableDisplayField
      label="Description"
      :text="description"
      variant="ghost"
      @edit="wrapperRef.startEditing()"
    />
  </template>

  <template #edit="{ model }">
    <!-- Use FusionTextArea instead of FusionTextInput -->
    <FusionTextArea
      v-model="model"
      label="Description"
      placeholder="Type your description..."
      variant="outline"
    />
  </template>

  <template #actions="{ model }">
    <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
    <FusionButton text="Save" variant="solid" @click="save(model)" />
  </template>
</EditableFieldWrapper>
\`\`\`
        `}}},render(){const e=t("This channel is for backend engineering discussions, deploys, and incidents."),n=t(null);function a(i){e.value=i,l()}return{components:{EditableFieldWrapper:u,EditableDisplayField:m,FusionTextArea:T,FusionButton:c},setup(){return{description:e,wrapperRef:n,save:a,closeEditor:l}},template:`
      <div style="max-width:420px;padding:20px;">
        <EditableFieldWrapper ref="wrapperRef" v-model="description">
          <template #read>
            <EditableDisplayField label="Description" :text="description" variant="ghost" @edit="wrapperRef.startEditing()" />
          </template>
          <template #edit="{ model }">
            <FusionTextArea
              v-model="model"
              label="Description"
              placeholder="Type your description..."
              variant="outline"
            />
          </template>
          <template #actions="{ model }">
            <div style="display:flex;justify-content:flex-end;gap:8px;">
              <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
              <FusionButton text="Save" variant="solid" @click="save(model)" />
            </div>
          </template>
        </EditableFieldWrapper>
      </div>
      `}}},w={name:"Inline / Autocomplete",parameters:{docs:{description:{story:`
**When to use:** Searchable single-select fields — roles, status, assignee, category.

> ⚠️ **Always add \`:disableOutsideClose="true"\`** when using Autocomplete, Select, or any dropdown
> in the edit slot. Without it, clicking a dropdown option triggers an outside-click and closes
> the editor before the selection is registered.

\`\`\`vue
<EditableFieldWrapper
  ref="wrapperRef"
  v-model="salutation"
  :disableOutsideClose="true"
>
  ...
</EditableFieldWrapper>
\`\`\`
        `}}},render(){const e=t("Mr"),n=t("Mr"),a=t(null),i=[{label:"Mr",value:"Mr"},{label:"Mrs",value:"Mrs"},{label:"Miss",value:"Miss"},{label:"Dr",value:"Dr"}];function r(){e.value=n.value,l()}return{components:{EditableFieldWrapper:u,EditableDisplayField:m,FusionAutocomplete:W,FusionButton:c},setup(){return{salutation:e,selectedSalutation:n,options:i,wrapperRef:a,save:r,closeEditor:l}},template:`
      <div style="max-width:380px;padding:20px;">
        <EditableFieldWrapper ref="wrapperRef" v-model="salutation" :disableOutsideClose="true">
          <template #read>
            <EditableDisplayField label="Salutation" :text="salutation" variant="ghost" @edit="wrapperRef.startEditing()" />
          </template>
          <template #edit>
            <FusionAutocomplete v-model="selectedSalutation" :options="options" label="Salutation" variant="button" formWrapperWidth="100%" />
          </template>
          <template #actions>
            <div style="display:flex;justify-content:flex-end;gap:8px;">
              <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
              <FusionButton text="Save" variant="solid" @click="save()" />
            </div>
          </template>
        </EditableFieldWrapper>
      </div>
      `}}},b={name:"Inline / With Avatar",parameters:{docs:{description:{story:`
**When to use:** Owner, assignee, or any person field where showing a face adds context.

Pass \`avatarSrc\` and/or \`avatarName\` directly to \`EditableDisplayField\`.
The wrapper itself needs no changes.

| Props | Result |
|---|---|
| \`avatarSrc\` only | Shows photo |
| \`avatarName\` only | Shows initials |
| \`avatarSrc\` + \`avatarName\` | Shows photo, falls back to initials if image fails *(recommended)* |

\`\`\`vue
<EditableDisplayField
  label="Owner"
  :text="ownerName"
  variant="ghost"
  avatarSrc="https://cdn.example.com/avatars/john.jpg"
  avatarName="John Carter"
  @edit="wrapperRef.startEditing()"
/>
\`\`\`
        `}}},render(){const e=t("John Carter"),n=t("John Carter"),a=t(null),i=t(null);function r(o){e.value=o,l()}function s(o){n.value=o,l()}return{components:{EditableFieldWrapper:u,EditableDisplayField:m,FusionTextInput:y,FusionButton:c},setup(){return{fullName:e,fullNameInitials:n,wrapperRefImg:a,wrapperRefInitials:i,saveImg:r,saveInitials:s,closeEditor:l}},template:`
      <div style="max-width:380px;padding:20px;display:flex;flex-direction:column;gap:16px;">
        <!-- Photo + initials fallback -->
        <EditableFieldWrapper ref="wrapperRefImg" v-model="fullName">
          <template #read>
            <EditableDisplayField label="Owner (photo + fallback)" :text="fullName" variant="ghost"
              avatarSrc="https://i.pravatar.cc/150?img=12" avatarName="John Carter"
              @edit="wrapperRefImg.startEditing()" />
          </template>
          <template #edit="{ model }">
            <FusionTextInput v-model="model" label="Owner" formWrapperWidth="100%" />
          </template>
          <template #actions="{ model }">
            <div style="display:flex;justify-content:flex-end;gap:8px;">
              <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
              <FusionButton text="Save" variant="solid" @click="saveImg(model)" />
            </div>
          </template>
        </EditableFieldWrapper>

        <!-- Initials only -->
        <EditableFieldWrapper ref="wrapperRefInitials" v-model="fullNameInitials">
          <template #read>
            <EditableDisplayField label="Owner (initials only)" :text="fullNameInitials" variant="ghost"
              avatarName="John Carter" @edit="wrapperRefInitials.startEditing()" />
          </template>
          <template #edit="{ model }">
            <FusionTextInput v-model="model" label="Owner" formWrapperWidth="100%" />
          </template>
          <template #actions="{ model }">
            <div style="display:flex;justify-content:flex-end;gap:8px;">
              <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
              <FusionButton text="Save" variant="solid" @click="saveInitials(model)" />
            </div>
          </template>
        </EditableFieldWrapper>
      </div>
      `}}},F={name:"Teleport / Text Input (Table)",parameters:{docs:{description:{story:`
**When to use:** Table cells, compact lists — anywhere inline editing would break the layout.

In teleport mode the editor card floats above the page, anchored to the cell that was clicked.
Use \`openTeleport(event)\` instead of \`startEditing()\` — the click event is needed to
calculate the popup position.

\`\`\`vue
<EditableFieldWrapper
  :ref="el => wrapperRefs[row.id] = el"
  mode="teleport"
  v-model="row.email"
>
  <template #read>
    <EditableDisplayField
      :text="row.email"
      variant="outline"
      @edit="wrapperRefs[row.id]?.openTeleport($event)"
    />
  </template>
  <template #edit="{ model }">
    <FusionTextInput v-model="model" label="Email" />
  </template>
  <template #actions="{ model }">
    <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
    <FusionButton text="Save" variant="solid" @click="save(row.id, model)" />
  </template>
</EditableFieldWrapper>
\`\`\`
        `}}},render(){const e=t([{id:1,email:"john@doe.com"},{id:2,email:"jane@doe.com"},{id:3,email:"sam@doe.com"}]),n=[{label:"Email",key:"email",width:"220px"}];return{components:{FusionListView:g,EditableFieldWrapper:u,EditableDisplayField:m,FusionTextInput:y,FusionButton:c},setup(){const a=t({});function i(s,o){a.value[s]?.openTeleport?.(o)}function r(s,o){const d=e.value.find(p=>p.id===s);d&&(d.email=o),l()}return{rows:e,columns:n,wrapperRefs:a,openEditor:i,saveField:r,closeEditor:l}},template:`
      <FusionListView :columns="columns" :rows="rows" rowKey="id" showHeader>
        <template #cell-email="{ row }">
          <EditableFieldWrapper :ref="el => wrapperRefs[row.id] = el" mode="teleport" v-model="row.email">
            <template #read>
              <EditableDisplayField :text="row.email" variant="outline" @edit="openEditor(row.id, $event)" />
            </template>
            <template #edit="{ model }">
              <FusionTextInput v-model="model" label="Email" />
            </template>
            <template #actions="{ model }">
              <div style="display:flex;justify-content:flex-end;gap:8px;">
                <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
                <FusionButton text="Save" variant="solid" @click="saveField(row.id, model)" />
              </div>
            </template>
          </EditableFieldWrapper>
        </template>
      </FusionListView>
      `}}},x={name:"Teleport / Text Area (Table)",parameters:{docs:{description:{story:`
**When to use:** Multi-line fields (notes, descriptions) inside a table — same teleport
pattern as Text Input but with \`FusionTextArea\` in the edit slot.

\`\`\`vue
<template #edit="{ model }">
  <FusionTextArea
    v-model="model"
    label="Notes"
    placeholder="Add a note..."
    variant="outline"
  />
</template>
\`\`\`
        `}}},render(){const e=t([{id:1,notes:"Needs follow-up after the Q2 review."},{id:2,notes:"Reached out via email, awaiting response."},{id:3,notes:""}]),n=[{label:"Notes",key:"notes",width:"280px"}];return{components:{FusionListView:g,EditableFieldWrapper:u,EditableDisplayField:m,FusionTextArea:T,FusionButton:c},setup(){const a=t({});function i(s,o){a.value[s]?.openTeleport?.(o)}function r(s,o){const d=e.value.find(p=>p.id===s);d&&(d.notes=o),l()}return{rows:e,columns:n,wrapperRefs:a,openEditor:i,saveField:r,closeEditor:l}},template:`
      <FusionListView :columns="columns" :rows="rows" rowKey="id" showHeader>
        <template #cell-notes="{ row }">
          <EditableFieldWrapper :ref="el => wrapperRefs[row.id] = el" mode="teleport" v-model="row.notes">
            <template #read>
              <EditableDisplayField :text="row.notes || 'Add a note...'" variant="outline" @edit="openEditor(row.id, $event)" />
            </template>
            <template #edit="{ model }">
              <FusionTextArea v-model="model" label="Notes" placeholder="Add a note..." variant="outline" />
            </template>
            <template #actions="{ model }">
              <div style="display:flex;justify-content:flex-end;gap:8px;">
                <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
                <FusionButton text="Save" variant="solid" @click="saveField(row.id, model)" />
              </div>
            </template>
          </EditableFieldWrapper>
        </template>
      </FusionListView>
      `}}},h={name:"Teleport / Autocomplete (Table)",parameters:{docs:{description:{story:`
**When to use:** Dropdown fields inside a table — roles, status, tags.

Combine \`mode="teleport"\` with \`:disableOutsideClose="true"\`.
Both are required when the edit slot contains a dropdown component.

\`\`\`vue
<EditableFieldWrapper
  mode="teleport"
  :disableOutsideClose="true"
  v-model="row.role"
>
\`\`\`
        `}}},render(){const e=t([{id:1,role:"Developer"},{id:2,role:"Designer"}]),n=[{label:"Role",key:"role",width:"200px"}],a=[{label:"Developer",value:"Developer"},{label:"Designer",value:"Designer"},{label:"Product Manager",value:"PM"}];return{components:{FusionListView:g,EditableFieldWrapper:u,EditableDisplayField:m,FusionAutocomplete:W,FusionButton:c},setup(){const i=t({}),r=t(null);function s(d,p){r.value=e.value.find(E=>E.id===d)?.role||null,i.value[d]?.openTeleport?.(p)}function o(d){const p=e.value.find(E=>E.id===d);p&&r.value&&(p.role=r.value),l()}return{rows:e,columns:n,options:a,selected:r,wrapperRefs:i,openEditor:s,saveField:o,closeEditor:l}},template:`
      <FusionListView :columns="columns" :rows="rows" rowKey="id" showHeader>
        <template #cell-role="{ row }">
          <EditableFieldWrapper :ref="el => wrapperRefs[row.id] = el" mode="teleport" v-model="row.role" :disableOutsideClose="true">
            <template #read>
              <EditableDisplayField :text="row.role" variant="outline" @edit="openEditor(row.id, $event)" />
            </template>
            <template #edit>
              <FusionAutocomplete v-model="selected" :options="options" label="Role" variant="button" formWrapperWidth="100%" />
            </template>
            <template #actions>
              <div style="display:flex;justify-content:flex-end;gap:8px;">
                <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
                <FusionButton text="Save" variant="solid" @click="saveField(row.id)" />
              </div>
            </template>
          </EditableFieldWrapper>
        </template>
      </FusionListView>
      `}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Inline / Text Input",
  parameters: {
    docs: {
      description: {
        story: \`
**When to use:** Single-line fields like name, email, title, phone number.

The \\\`#edit\\\` slot receives a reactive \\\`model\\\` object via slot props.
Bind your input to \\\`model\\\` — it holds a safe clone of \\\`modelValue\\\`.
When the user saves, pass \\\`model\\\` back to the parent to commit.

\\\`\\\`\\\`vue
<EditableFieldWrapper ref="wrapperRef" v-model="fullName">
  <template #read>
    <EditableDisplayField
      label="Full Name"
      :text="fullName"
      variant="ghost"
      @edit="wrapperRef.startEditing()"
    />
  </template>

  <template #edit="{ model }">
    <FusionTextInput v-model="model" label="Full Name" formWrapperWidth="100%" />
  </template>

  <template #actions="{ model }">
    <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
    <FusionButton text="Save" variant="solid" @click="save(model)" />
  </template>
</EditableFieldWrapper>
\\\`\\\`\\\`
        \`
      }
    }
  },
  render() {
    const fullName = ref("John Carter");
    const wrapperRef = ref<any>(null);
    function save(value: string) {
      fullName.value = value;
      closeEditor();
    }
    return {
      components: {
        EditableFieldWrapper,
        EditableDisplayField,
        FusionTextInput,
        FusionButton
      },
      setup() {
        return {
          fullName,
          wrapperRef,
          save,
          closeEditor
        };
      },
      template: \`
      <div style="max-width:380px;padding:20px;">
        <EditableFieldWrapper ref="wrapperRef" v-model="fullName">
          <template #read>
            <EditableDisplayField label="Full Name" :text="fullName" variant="ghost" @edit="wrapperRef.startEditing()" />
          </template>
          <template #edit="{ model }">
            <FusionTextInput v-model="model" label="Full Name" formWrapperWidth="100%" />
          </template>
          <template #actions="{ model }">
            <div style="display:flex;justify-content:flex-end;gap:8px;">
              <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
              <FusionButton text="Save" variant="solid" @click="save(model)" />
            </div>
          </template>
        </EditableFieldWrapper>
      </div>
      \`
    };
  }
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Inline / Text Area",
  parameters: {
    docs: {
      description: {
        story: \`
**When to use:** Multi-line fields — descriptions, notes, bios, messages, comments.

Swap \\\`FusionTextInput\\\` for \\\`FusionTextArea\\\` in the \\\`#edit\\\` slot.
Everything else is identical.

\\\`\\\`\\\`vue
<EditableFieldWrapper ref="wrapperRef" v-model="description">
  <template #read>
    <EditableDisplayField
      label="Description"
      :text="description"
      variant="ghost"
      @edit="wrapperRef.startEditing()"
    />
  </template>

  <template #edit="{ model }">
    <!-- Use FusionTextArea instead of FusionTextInput -->
    <FusionTextArea
      v-model="model"
      label="Description"
      placeholder="Type your description..."
      variant="outline"
    />
  </template>

  <template #actions="{ model }">
    <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
    <FusionButton text="Save" variant="solid" @click="save(model)" />
  </template>
</EditableFieldWrapper>
\\\`\\\`\\\`
        \`
      }
    }
  },
  render() {
    const description = ref("This channel is for backend engineering discussions, deploys, and incidents.");
    const wrapperRef = ref<any>(null);
    function save(value: string) {
      description.value = value;
      closeEditor();
    }
    return {
      components: {
        EditableFieldWrapper,
        EditableDisplayField,
        FusionTextArea,
        FusionButton
      },
      setup() {
        return {
          description,
          wrapperRef,
          save,
          closeEditor
        };
      },
      template: \`
      <div style="max-width:420px;padding:20px;">
        <EditableFieldWrapper ref="wrapperRef" v-model="description">
          <template #read>
            <EditableDisplayField label="Description" :text="description" variant="ghost" @edit="wrapperRef.startEditing()" />
          </template>
          <template #edit="{ model }">
            <FusionTextArea
              v-model="model"
              label="Description"
              placeholder="Type your description..."
              variant="outline"
            />
          </template>
          <template #actions="{ model }">
            <div style="display:flex;justify-content:flex-end;gap:8px;">
              <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
              <FusionButton text="Save" variant="solid" @click="save(model)" />
            </div>
          </template>
        </EditableFieldWrapper>
      </div>
      \`
    };
  }
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "Inline / Autocomplete",
  parameters: {
    docs: {
      description: {
        story: \`
**When to use:** Searchable single-select fields — roles, status, assignee, category.

> ⚠️ **Always add \\\`:disableOutsideClose="true"\\\`** when using Autocomplete, Select, or any dropdown
> in the edit slot. Without it, clicking a dropdown option triggers an outside-click and closes
> the editor before the selection is registered.

\\\`\\\`\\\`vue
<EditableFieldWrapper
  ref="wrapperRef"
  v-model="salutation"
  :disableOutsideClose="true"
>
  ...
</EditableFieldWrapper>
\\\`\\\`\\\`
        \`
      }
    }
  },
  render() {
    const salutation = ref("Mr");
    const selectedSalutation = ref("Mr");
    const wrapperRef = ref<any>(null);
    const options = [{
      label: "Mr",
      value: "Mr"
    }, {
      label: "Mrs",
      value: "Mrs"
    }, {
      label: "Miss",
      value: "Miss"
    }, {
      label: "Dr",
      value: "Dr"
    }];
    function save() {
      salutation.value = selectedSalutation.value;
      closeEditor();
    }
    return {
      components: {
        EditableFieldWrapper,
        EditableDisplayField,
        FusionAutocomplete,
        FusionButton
      },
      setup() {
        return {
          salutation,
          selectedSalutation,
          options,
          wrapperRef,
          save,
          closeEditor
        };
      },
      template: \`
      <div style="max-width:380px;padding:20px;">
        <EditableFieldWrapper ref="wrapperRef" v-model="salutation" :disableOutsideClose="true">
          <template #read>
            <EditableDisplayField label="Salutation" :text="salutation" variant="ghost" @edit="wrapperRef.startEditing()" />
          </template>
          <template #edit>
            <FusionAutocomplete v-model="selectedSalutation" :options="options" label="Salutation" variant="button" formWrapperWidth="100%" />
          </template>
          <template #actions>
            <div style="display:flex;justify-content:flex-end;gap:8px;">
              <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
              <FusionButton text="Save" variant="solid" @click="save()" />
            </div>
          </template>
        </EditableFieldWrapper>
      </div>
      \`
    };
  }
}`,...w.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Inline / With Avatar",
  parameters: {
    docs: {
      description: {
        story: \`
**When to use:** Owner, assignee, or any person field where showing a face adds context.

Pass \\\`avatarSrc\\\` and/or \\\`avatarName\\\` directly to \\\`EditableDisplayField\\\`.
The wrapper itself needs no changes.

| Props | Result |
|---|---|
| \\\`avatarSrc\\\` only | Shows photo |
| \\\`avatarName\\\` only | Shows initials |
| \\\`avatarSrc\\\` + \\\`avatarName\\\` | Shows photo, falls back to initials if image fails *(recommended)* |

\\\`\\\`\\\`vue
<EditableDisplayField
  label="Owner"
  :text="ownerName"
  variant="ghost"
  avatarSrc="https://cdn.example.com/avatars/john.jpg"
  avatarName="John Carter"
  @edit="wrapperRef.startEditing()"
/>
\\\`\\\`\\\`
        \`
      }
    }
  },
  render() {
    const fullName = ref("John Carter");
    const fullNameInitials = ref("John Carter");
    const wrapperRefImg = ref<any>(null);
    const wrapperRefInitials = ref<any>(null);
    function saveImg(value: string) {
      fullName.value = value;
      closeEditor();
    }
    function saveInitials(value: string) {
      fullNameInitials.value = value;
      closeEditor();
    }
    return {
      components: {
        EditableFieldWrapper,
        EditableDisplayField,
        FusionTextInput,
        FusionButton
      },
      setup() {
        return {
          fullName,
          fullNameInitials,
          wrapperRefImg,
          wrapperRefInitials,
          saveImg,
          saveInitials,
          closeEditor
        };
      },
      template: \`
      <div style="max-width:380px;padding:20px;display:flex;flex-direction:column;gap:16px;">
        <!-- Photo + initials fallback -->
        <EditableFieldWrapper ref="wrapperRefImg" v-model="fullName">
          <template #read>
            <EditableDisplayField label="Owner (photo + fallback)" :text="fullName" variant="ghost"
              avatarSrc="https://i.pravatar.cc/150?img=12" avatarName="John Carter"
              @edit="wrapperRefImg.startEditing()" />
          </template>
          <template #edit="{ model }">
            <FusionTextInput v-model="model" label="Owner" formWrapperWidth="100%" />
          </template>
          <template #actions="{ model }">
            <div style="display:flex;justify-content:flex-end;gap:8px;">
              <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
              <FusionButton text="Save" variant="solid" @click="saveImg(model)" />
            </div>
          </template>
        </EditableFieldWrapper>

        <!-- Initials only -->
        <EditableFieldWrapper ref="wrapperRefInitials" v-model="fullNameInitials">
          <template #read>
            <EditableDisplayField label="Owner (initials only)" :text="fullNameInitials" variant="ghost"
              avatarName="John Carter" @edit="wrapperRefInitials.startEditing()" />
          </template>
          <template #edit="{ model }">
            <FusionTextInput v-model="model" label="Owner" formWrapperWidth="100%" />
          </template>
          <template #actions="{ model }">
            <div style="display:flex;justify-content:flex-end;gap:8px;">
              <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
              <FusionButton text="Save" variant="solid" @click="saveInitials(model)" />
            </div>
          </template>
        </EditableFieldWrapper>
      </div>
      \`
    };
  }
}`,...b.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: "Teleport / Text Input (Table)",
  parameters: {
    docs: {
      description: {
        story: \`
**When to use:** Table cells, compact lists — anywhere inline editing would break the layout.

In teleport mode the editor card floats above the page, anchored to the cell that was clicked.
Use \\\`openTeleport(event)\\\` instead of \\\`startEditing()\\\` — the click event is needed to
calculate the popup position.

\\\`\\\`\\\`vue
<EditableFieldWrapper
  :ref="el => wrapperRefs[row.id] = el"
  mode="teleport"
  v-model="row.email"
>
  <template #read>
    <EditableDisplayField
      :text="row.email"
      variant="outline"
      @edit="wrapperRefs[row.id]?.openTeleport($event)"
    />
  </template>
  <template #edit="{ model }">
    <FusionTextInput v-model="model" label="Email" />
  </template>
  <template #actions="{ model }">
    <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
    <FusionButton text="Save" variant="solid" @click="save(row.id, model)" />
  </template>
</EditableFieldWrapper>
\\\`\\\`\\\`
        \`
      }
    }
  },
  render() {
    const rows = ref([{
      id: 1,
      email: "john@doe.com"
    }, {
      id: 2,
      email: "jane@doe.com"
    }, {
      id: 3,
      email: "sam@doe.com"
    }]);
    const columns = [{
      label: "Email",
      key: "email",
      width: "220px"
    }];
    return {
      components: {
        FusionListView,
        EditableFieldWrapper,
        EditableDisplayField,
        FusionTextInput,
        FusionButton
      },
      setup() {
        const wrapperRefs = ref<Record<number, any>>({});
        function openEditor(id: number, event: MouseEvent) {
          wrapperRefs.value[id]?.openTeleport?.(event);
        }
        function saveField(id: number, value: string) {
          const row = rows.value.find(r => r.id === id);
          if (row) row.email = value;
          closeEditor();
        }
        return {
          rows,
          columns,
          wrapperRefs,
          openEditor,
          saveField,
          closeEditor
        };
      },
      template: \`
      <FusionListView :columns="columns" :rows="rows" rowKey="id" showHeader>
        <template #cell-email="{ row }">
          <EditableFieldWrapper :ref="el => wrapperRefs[row.id] = el" mode="teleport" v-model="row.email">
            <template #read>
              <EditableDisplayField :text="row.email" variant="outline" @edit="openEditor(row.id, $event)" />
            </template>
            <template #edit="{ model }">
              <FusionTextInput v-model="model" label="Email" />
            </template>
            <template #actions="{ model }">
              <div style="display:flex;justify-content:flex-end;gap:8px;">
                <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
                <FusionButton text="Save" variant="solid" @click="saveField(row.id, model)" />
              </div>
            </template>
          </EditableFieldWrapper>
        </template>
      </FusionListView>
      \`
    };
  }
}`,...F.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Teleport / Text Area (Table)",
  parameters: {
    docs: {
      description: {
        story: \`
**When to use:** Multi-line fields (notes, descriptions) inside a table — same teleport
pattern as Text Input but with \\\`FusionTextArea\\\` in the edit slot.

\\\`\\\`\\\`vue
<template #edit="{ model }">
  <FusionTextArea
    v-model="model"
    label="Notes"
    placeholder="Add a note..."
    variant="outline"
  />
</template>
\\\`\\\`\\\`
        \`
      }
    }
  },
  render() {
    const rows = ref([{
      id: 1,
      notes: "Needs follow-up after the Q2 review."
    }, {
      id: 2,
      notes: "Reached out via email, awaiting response."
    }, {
      id: 3,
      notes: ""
    }]);
    const columns = [{
      label: "Notes",
      key: "notes",
      width: "280px"
    }];
    return {
      components: {
        FusionListView,
        EditableFieldWrapper,
        EditableDisplayField,
        FusionTextArea,
        FusionButton
      },
      setup() {
        const wrapperRefs = ref<Record<number, any>>({});
        function openEditor(id: number, event: MouseEvent) {
          wrapperRefs.value[id]?.openTeleport?.(event);
        }
        function saveField(id: number, value: string) {
          const row = rows.value.find(r => r.id === id);
          if (row) row.notes = value;
          closeEditor();
        }
        return {
          rows,
          columns,
          wrapperRefs,
          openEditor,
          saveField,
          closeEditor
        };
      },
      template: \`
      <FusionListView :columns="columns" :rows="rows" rowKey="id" showHeader>
        <template #cell-notes="{ row }">
          <EditableFieldWrapper :ref="el => wrapperRefs[row.id] = el" mode="teleport" v-model="row.notes">
            <template #read>
              <EditableDisplayField :text="row.notes || 'Add a note...'" variant="outline" @edit="openEditor(row.id, $event)" />
            </template>
            <template #edit="{ model }">
              <FusionTextArea v-model="model" label="Notes" placeholder="Add a note..." variant="outline" />
            </template>
            <template #actions="{ model }">
              <div style="display:flex;justify-content:flex-end;gap:8px;">
                <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
                <FusionButton text="Save" variant="solid" @click="saveField(row.id, model)" />
              </div>
            </template>
          </EditableFieldWrapper>
        </template>
      </FusionListView>
      \`
    };
  }
}`,...x.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Teleport / Autocomplete (Table)",
  parameters: {
    docs: {
      description: {
        story: \`
**When to use:** Dropdown fields inside a table — roles, status, tags.

Combine \\\`mode="teleport"\\\` with \\\`:disableOutsideClose="true"\\\`.
Both are required when the edit slot contains a dropdown component.

\\\`\\\`\\\`vue
<EditableFieldWrapper
  mode="teleport"
  :disableOutsideClose="true"
  v-model="row.role"
>
\\\`\\\`\\\`
        \`
      }
    }
  },
  render() {
    const rows = ref([{
      id: 1,
      role: "Developer"
    }, {
      id: 2,
      role: "Designer"
    }]);
    const columns = [{
      label: "Role",
      key: "role",
      width: "200px"
    }];
    const options = [{
      label: "Developer",
      value: "Developer"
    }, {
      label: "Designer",
      value: "Designer"
    }, {
      label: "Product Manager",
      value: "PM"
    }];
    return {
      components: {
        FusionListView,
        EditableFieldWrapper,
        EditableDisplayField,
        FusionAutocomplete,
        FusionButton
      },
      setup() {
        const wrapperRefs = ref<Record<number, any>>({});
        const selected = ref<string | null>(null);
        function openEditor(id: number, event: MouseEvent) {
          selected.value = rows.value.find(r => r.id === id)?.role || null;
          wrapperRefs.value[id]?.openTeleport?.(event);
        }
        function saveField(id: number) {
          const row = rows.value.find(r => r.id === id);
          if (row && selected.value) row.role = selected.value;
          closeEditor();
        }
        return {
          rows,
          columns,
          options,
          selected,
          wrapperRefs,
          openEditor,
          saveField,
          closeEditor
        };
      },
      template: \`
      <FusionListView :columns="columns" :rows="rows" rowKey="id" showHeader>
        <template #cell-role="{ row }">
          <EditableFieldWrapper :ref="el => wrapperRefs[row.id] = el" mode="teleport" v-model="row.role" :disableOutsideClose="true">
            <template #read>
              <EditableDisplayField :text="row.role" variant="outline" @edit="openEditor(row.id, $event)" />
            </template>
            <template #edit>
              <FusionAutocomplete v-model="selected" :options="options" label="Role" variant="button" formWrapperWidth="100%" />
            </template>
            <template #actions>
              <div style="display:flex;justify-content:flex-end;gap:8px;">
                <FusionButton text="Cancel" variant="subtle" @click="closeEditor()" />
                <FusionButton text="Save" variant="solid" @click="saveField(row.id)" />
              </div>
            </template>
          </EditableFieldWrapper>
        </template>
      </FusionListView>
      \`
    };
  }
}`,...h.parameters?.docs?.source}}};const S=["Inline_TextInput","Inline_TextArea","Inline_Autocomplete","Inline_WithAvatar","Teleport_TextInput_Table","Teleport_TextArea_Table","Teleport_Autocomplete_Table"];export{w as Inline_Autocomplete,f as Inline_TextArea,v as Inline_TextInput,b as Inline_WithAvatar,h as Teleport_Autocomplete_Table,x as Teleport_TextArea_Table,F as Teleport_TextInput_Table,S as __namedExportsOrder,R as default};
