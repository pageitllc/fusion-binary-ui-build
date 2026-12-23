import{aC as e,r as c}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const d={title:"Fusion/Forms/Selection/FuThemeSelector",component:e,tags:["autodocs"],argTypes:{modelValue:{control:"select",options:["light","dark","auto"]},themes:{control:"object"}}},r={render:t=>({components:{FuThemeSelector:e},setup(){const a=c("auto");return{args:t,selected:a}},template:'<FuThemeSelector v-model="selected" />'})},s={render:()=>({components:{FuThemeSelector:e},setup(){return{selected:c("light")}},template:'<FuThemeSelector v-model="selected" />'})},o={render:()=>({components:{FuThemeSelector:e},setup(){return{selected:c("dark")}},template:'<FuThemeSelector v-model="selected" />'})},n={render:()=>({components:{FuThemeSelector:e},setup(){return{selected:c("nord"),themes:[{key:"solarized",name:"Solarized"},{key:"nord",name:"Nord"},{key:"dracula",name:"Dracula"}]}},template:'<FuThemeSelector v-model="selected" :themes="themes" />'})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FuThemeSelector
    },
    setup() {
      const selected = ref('auto');
      return {
        args,
        selected
      };
    },
    template: \`<FuThemeSelector v-model="selected" />\`
  })
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FuThemeSelector
    },
    setup() {
      const selected = ref('light');
      return {
        selected
      };
    },
    template: \`<FuThemeSelector v-model="selected" />\`
  })
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FuThemeSelector
    },
    setup() {
      const selected = ref('dark');
      return {
        selected
      };
    },
    template: \`<FuThemeSelector v-model="selected" />\`
  })
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      FuThemeSelector
    },
    setup() {
      const selected = ref('nord');
      const themes = [{
        key: 'solarized',
        name: 'Solarized'
      }, {
        key: 'nord',
        name: 'Nord'
      }, {
        key: 'dracula',
        name: 'Dracula'
      }];
      return {
        selected,
        themes
      };
    },
    template: \`<FuThemeSelector v-model="selected" :themes="themes" />\`
  })
}`,...n.parameters?.docs?.source}}};const u=["Default","SelectedLight","SelectedDark","CustomThemes"];export{n as CustomThemes,r as Default,o as SelectedDark,s as SelectedLight,u as __namedExportsOrder,d as default};
