import{c as i,aW as o,r as t}from"./iframe-CyvmX4AN.js";import{S as a}from"./sliders-horizontal-BsjgzwBZ.js";import"./preload-helper-Ct5FWWRu.js";/**
 * @license @lucide/vue v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r={name:"columns-3",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]],aliases:["panels-left-right"]},l=i(r),h={title:"Fusion/Menus/FusionCheckboxDropdown",component:o,tags:["autodocs"],parameters:{docs:{description:{component:'\nA button that opens a list of checkboxes. Use it to tuck away options that can be on together\n(view options, visible columns, quick filters) so a toolbar stays clean.\n\n- `v-model` is the list of values that are on.\n- The button shows how many are on ("View · 3"); turn that off with `showCount: false`.\n- Each option can have a `description` line and can be `disabled`.\n        '}}}},d=[{value:"bands",label:"Project bands"},{value:"gridlines",label:"Week gridlines"},{value:"rowHover",label:"Full-row hover"},{value:"smartLabels",label:"Smart bar labels"}],e={render:()=>({components:{FusionCheckboxDropdown:o},setup(){return{on:t(["bands","gridlines","rowHover"]),viewOptions:d,SlidersHorizontal:a}},template:`<div style="padding:16px;display:flex;justify-content:flex-end;min-height:240px">
      <FusionCheckboxDropdown v-model="on" :options="viewOptions" text="View" :icon="SlidersHorizontal" align="right" />
    </div>
    <p style="font-size:13px;padding:0 16px">On: <b>{{ on.join(', ') || 'none' }}</b></p>`})},n={render:()=>({components:{FusionCheckboxDropdown:o},setup(){return{on:t(["name","status"]),options:[{value:"name",label:"Name",description:"Always shown",disabled:!0},{value:"status",label:"Status"},{value:"due",label:"Due date",description:"Late dates show in red"},{value:"hours",label:"Logged / estimate"}],Columns3:l}},template:`<div style="padding:16px;min-height:280px">
      <FusionCheckboxDropdown v-model="on" :options="options" text="Columns" title="Show columns" :icon="Columns3" variant="outline" />
    </div>`})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionCheckboxDropdown
    },
    setup() {
      const on = ref(["bands", "gridlines", "rowHover"]);
      return {
        on,
        viewOptions,
        SlidersHorizontal
      };
    },
    template: \`<div style="padding:16px;display:flex;justify-content:flex-end;min-height:240px">
      <FusionCheckboxDropdown v-model="on" :options="viewOptions" text="View" :icon="SlidersHorizontal" align="right" />
    </div>
    <p style="font-size:13px;padding:0 16px">On: <b>{{ on.join(', ') || 'none' }}</b></p>\`
  })
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FusionCheckboxDropdown
    },
    setup() {
      const on = ref(["name", "status"]);
      const options = [{
        value: "name",
        label: "Name",
        description: "Always shown",
        disabled: true
      }, {
        value: "status",
        label: "Status"
      }, {
        value: "due",
        label: "Due date",
        description: "Late dates show in red"
      }, {
        value: "hours",
        label: "Logged / estimate"
      }];
      return {
        on,
        options,
        Columns3
      };
    },
    template: \`<div style="padding:16px;min-height:280px">
      <FusionCheckboxDropdown v-model="on" :options="options" text="Columns" title="Show columns" :icon="Columns3" variant="outline" />
    </div>\`
  })
}`,...n.parameters?.docs?.source}}};const v=["ViewOptions","WithDescriptions"];export{e as ViewOptions,n as WithDescriptions,v as __namedExportsOrder,h as default};
