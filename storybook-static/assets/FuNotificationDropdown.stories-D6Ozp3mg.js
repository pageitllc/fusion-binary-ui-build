import{aj as i,ak as o}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const l={title:"Fusion/Menus/FuNotificationDropdown",component:o,tags:["autodocs"],parameters:{docs:{description:{component:`
The **FuNotificationDropdown** component displays a notification bell with an unread badge and a dropdown panel.  
The dropdown uses **Teleport** to render above all content with clean layering.

---

## Key Features
- Unread badge with configurable count  
- Dropdown aligns left, center, or right  
- Smooth fade and slide animation  
- Auto-closes when clicking outside  
- Supports dark and light bell styling  
- Accepts custom class overrides  
- Fully customizable dropdown body  

---

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| \`unreadCount\` | \`number\` | \`0\` | Number of unread items shown in the badge |
| \`bellIcon\` | \`Component | undefined\` | Lucide Bell | Override the bell icon |
| \`align\` | \`"left" | "center" | "right"\` | \`"right"\` | Aligns the dropdown panel |
| \`bellStyle\` | \`"light" | "dark"\` | \`"light"\` | Sets bell color mode |
| \`bellClass\` | \`string\` | \`""\` | Custom class applied to the bell trigger wrapper |

---

## Slots

| Slot | Description |
|------|-------------|
| *(default)* | Dropdown content |

---

## Example: Using a Custom Class

\`\`\`vue
<template>
  <FuNotificationDropdown
    :unreadCount="4"
    align="right"
    bell-class="custom-bell-wrapper"
  >
    <div style="padding: 1rem;">
      <h4>System Alerts</h4>
      <p style="margin: 0;">This is a custom dropdown using a provided class.</p>
    </div>
  </FuNotificationDropdown>
</template>

<style>
.custom-bell-wrapper {
  background: #f4f4f4;
  padding: 6px;
  border-radius: 50%;
  border: 1px solid #ddd;
}
</style>
\`\`\`

        `}}}},e={render:t=>({components:{FuNotificationDropdown:o},setup(){return{args:t,notifications:[{id:1,title:"New Property Added",message:"A new listing was added by your team."},{id:2,title:"Tenant Payment",message:"John Doe paid rent for Flat 3B."},{id:3,title:"Maintenance Ticket",message:"Ticket #342 has been resolved."}]}},template:`
      <div style="display: flex; justify-content: center; padding: 2rem;">
        <FuNotificationDropdown v-bind="args">
          <div style="padding: 1rem;">
            <h4 style="margin-bottom: .5rem;">Recent Notifications</h4>

            <ul style="list-style: none; padding: 0; margin: 0;">
              <li v-for="n in notifications" :key="n.id" style="padding: .35rem 0;">
                <strong>{{ n.title }}</strong><br />
                <small>{{ n.message }}</small>
              </li>
            </ul>
          </div>
        </FuNotificationDropdown>
      </div>
    `}),args:{unreadCount:3,align:"right",bellIcon:i,bellStyle:"light",bellClass:""},parameters:{docs:{description:{story:"The default example displays an unread badge and a custom dropdown body listing recent notifications."}}}},n={render:t=>({components:{FuNotificationDropdown:o},setup(){return{args:t}},template:`
      <div style="display: flex; justify-content: center; padding: 2rem;">
        <FuNotificationDropdown v-bind="args">
          <div style="padding: 1rem;">
            <h4>Custom Class Example</h4>
            <p style="margin: 0;">This dropdown uses a custom wrapper class on the bell.</p>
          </div>
        </FuNotificationDropdown>
      </div>
    `}),args:{unreadCount:4,align:"right",bellClass:"storybook-custom-bell"},parameters:{docs:{description:{story:"This example demonstrates how `bellClass` can be used to style or theme the bell trigger area."}}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FuNotificationDropdown
    },
    setup() {
      const notifications = [{
        id: 1,
        title: "New Property Added",
        message: "A new listing was added by your team."
      }, {
        id: 2,
        title: "Tenant Payment",
        message: "John Doe paid rent for Flat 3B."
      }, {
        id: 3,
        title: "Maintenance Ticket",
        message: "Ticket #342 has been resolved."
      }];
      return {
        args,
        notifications
      };
    },
    template: \`
      <div style="display: flex; justify-content: center; padding: 2rem;">
        <FuNotificationDropdown v-bind="args">
          <div style="padding: 1rem;">
            <h4 style="margin-bottom: .5rem;">Recent Notifications</h4>

            <ul style="list-style: none; padding: 0; margin: 0;">
              <li v-for="n in notifications" :key="n.id" style="padding: .35rem 0;">
                <strong>{{ n.title }}</strong><br />
                <small>{{ n.message }}</small>
              </li>
            </ul>
          </div>
        </FuNotificationDropdown>
      </div>
    \`
  }),
  args: {
    unreadCount: 3,
    align: "right",
    bellIcon: Bell,
    bellStyle: "light",
    bellClass: ""
  },
  parameters: {
    docs: {
      description: {
        story: "The default example displays an unread badge and a custom dropdown body listing recent notifications."
      }
    }
  }
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      FuNotificationDropdown
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <div style="display: flex; justify-content: center; padding: 2rem;">
        <FuNotificationDropdown v-bind="args">
          <div style="padding: 1rem;">
            <h4>Custom Class Example</h4>
            <p style="margin: 0;">This dropdown uses a custom wrapper class on the bell.</p>
          </div>
        </FuNotificationDropdown>
      </div>
    \`
  }),
  args: {
    unreadCount: 4,
    align: "right",
    bellClass: "storybook-custom-bell"
  },
  parameters: {
    docs: {
      description: {
        story: "This example demonstrates how \`bellClass\` can be used to style or theme the bell trigger area."
      }
    }
  }
}`,...n.parameters?.docs?.source}}};const d=["Default","WithCustomClass"];export{e as Default,n as WithCustomClass,d as __namedExportsOrder,l as default};
