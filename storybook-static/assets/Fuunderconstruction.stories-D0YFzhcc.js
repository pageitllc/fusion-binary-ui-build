import{aP as o}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const i={title:"Fusion/Feedback/FuUnderConstruction",component:o,tags:["autodocs"],argTypes:{imageSrc:{control:"text"},imageAlt:{control:"text"},title:{control:"text"},subtitle:{control:"text"}}},t={args:{imageAlt:"Page under construction illustration",title:"Page Under Construction",subtitle:"We're working hard to get this ready. Check back soon!"}},e={args:{imageSrc:"/under-construction.png",imageAlt:"Coming soon illustration",title:"Coming Soon",subtitle:"Something awesome is on its way. Stay tuned!"}},r={args:{imageSrc:"/under-construction.png",title:"Not Quite Ready",subtitle:"This page is still being built. Head back to safety."},render:n=>({components:{FuUnderConstruction:o},setup(){return{args:n}},template:`
      <FuUnderConstruction v-bind="args">
        <button
          style="
            margin-top: 1rem;
            padding: 0.65rem 1.5rem;
            background: #6c63ff;
            color: #fff;
            border: none;
            border-radius: 10px;
            font-size: 0.95rem;
            cursor: pointer;
          "
          @click="() => alert('Going back!')"
        >
          ← Go Back Home
        </button>
      </FuUnderConstruction>
    `})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    imageAlt: 'Page under construction illustration',
    title: 'Page Under Construction',
    subtitle: "We're working hard to get this ready. Check back soon!"
  }
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    imageSrc: '/under-construction.png',
    imageAlt: 'Coming soon illustration',
    title: 'Coming Soon',
    subtitle: 'Something awesome is on its way. Stay tuned!'
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    imageSrc: '/under-construction.png',
    title: 'Not Quite Ready',
    subtitle: 'This page is still being built. Head back to safety.'
  },
  render: args => ({
    components: {
      FuUnderConstruction
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <FuUnderConstruction v-bind="args">
        <button
          style="
            margin-top: 1rem;
            padding: 0.65rem 1.5rem;
            background: #6c63ff;
            color: #fff;
            border: none;
            border-radius: 10px;
            font-size: 0.95rem;
            cursor: pointer;
          "
          @click="() => alert('Going back!')"
        >
          ← Go Back Home
        </button>
      </FuUnderConstruction>
    \`
  })
}`,...r.parameters?.docs?.source}}};const c=["Default","CustomText","WithCTA"];export{e as CustomText,t as Default,r as WithCTA,c as __namedExportsOrder,i as default};
