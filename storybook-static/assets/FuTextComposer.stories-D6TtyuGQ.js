import{w as n,r as i}from"./iframe-CyvmX4AN.js";import"./preload-helper-Ct5FWWRu.js";const p={title:"Fusion/Inputs/FuTextComposer",component:n,tags:["autodocs"],parameters:{docs:{description:{component:'\n**FuTextComposer** is the rich-text box used for comments, notes and replies, so they look and behave the same in every Skkido app. It collapses to a one-line prompt and expands to an editor with formatting, links, emoji, @mentions and (optionally) file attachments.\n\n### Modes\n- `mode="composer"` (default): a post box with avatar and Post/Save buttons. Use `variant` `comment`, `note` or `reply`.\n- `mode="field"`: a rich-text form input with `v-model` (HTML). No avatar or buttons; the surrounding form saves it.\n\n### Presets\n- `preset="comment"` (default): emoji, @mentions, inline code and (with an `uploader`) images.\n- `preset="document"`: page content written in a form; use with `mode="field"`. The toolbar has a block-type menu (Paragraph / Heading 2 / Heading 3), bold, italic, underline, strikethrough, link, bullet and numbered lists, alignment (left / centre / right), quote and clear formatting. No emoji, mentions, code or images. Pasted H1 becomes H2 and H4–H6 become H3. The HTML uses only `p, h2, h3, strong, em, u, s, ul, ol, li, blockquote, a` and `style="text-align: center|right"`.\n\nThe preset is read once, when the editor is created.\n\n### Links\nAn address typed without a scheme is completed: `www.example.com` becomes `https://www.example.com` and `help@example.com` becomes `mailto:help@example.com`.\n\n### Events\n`submit` / `save` give `{ html, text, attachmentIds }`. `cancel` fires when the composer is closed. Set `submitting` while your request is in flight.\n\n### Editing an existing note or comment\nCall `edit(html)` on a ref; `reset()` clears it; `focus()` focuses it.\n\n### Mentions\nPass `members` (`[{ id, name, avatar? }]`) or a `loadMembers` function that fills them lazily. With neither, there is nobody to mention: "Mention" is hidden and typing @ doesn\'t open the people list.\n\n### Attachments\nPass an `uploader` (`(file, kind) => Promise<{ id, name, size, mime_type, url }>`). Without one the composer is text-only.\n\n### Showing the result\nRun saved HTML through `sanitizeHtml()` before putting it in `v-html`.\n\n```vue\n<FuTextComposer\n  variant="note"\n  authorName="Jane Doe"\n  :members="admins"\n  :submitting="saving"\n  @submit="({ html }) => saveNote(html)"\n/>\n```\n        '}}},argTypes:{variant:{control:"select",options:["comment","note","reply"]},mode:{control:"select",options:["composer","field"]},preset:{control:"select",options:["comment","document"],description:"Which tools the editor offers. Read once, when the editor is created."},defaultExpanded:{control:"boolean"},shortcut:{control:"boolean",description:"Global C key opens the composer. Only one per page should have it."},submitting:{control:"boolean"}}},s=[{id:1,name:"Jane Doe"},{id:2,name:"Tom Hargreaves"},{id:3,name:"Priya Raman"}],e={args:{authorName:"Jane Doe",variant:"comment",members:s,shortcut:!1}},t={args:{authorName:"Jane Doe",variant:"note",defaultExpanded:!0,members:s,shortcut:!1}},o={args:{authorName:"Jane Doe",variant:"reply",defaultExpanded:!0,shortcut:!1}},a={args:{mode:"field",modelValue:"<p>Rich text as a form field</p>",shortcut:!1}},r={parameters:{docs:{description:{story:'Field mode with `preset="document"`, for page content such as the "Login unavailable" message. The HTML from `v-model` is shown under the editor, so you can see headings and alignment round-trip.'}}},render:()=>({components:{FuTextComposer:n},setup(){return{html:i(`<h2>Login is paused</h2><p>We're doing <strong>scheduled maintenance</strong> and will be back shortly.</p><ul><li><p>Your data is safe</p></li><li><p>No action is needed</p></li></ul><p style="text-align: center">Questions? <a target="_blank" rel="noopener noreferrer nofollow" href="mailto:help@skkido.com">help@skkido.com</a></p>`)}},template:`
      <div style="max-width: 640px; display: flex; flex-direction: column; gap: 12px">
        <FuTextComposer
          v-model="html"
          mode="field"
          preset="document"
          placeholder="What people see while login is off…"
          :shortcut="false"
        />
        <pre style="margin: 0; padding: 12px; font-size: 12px; white-space: pre-wrap; word-break: break-all; border-radius: 8px; background: var(--fu-surface-background); color: var(--fu-color-text-secondary)">{{ html }}</pre>
      </div>
    `})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    authorName: "Jane Doe",
    variant: "comment",
    members,
    shortcut: false
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    authorName: "Jane Doe",
    variant: "note",
    defaultExpanded: true,
    members,
    shortcut: false
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    authorName: "Jane Doe",
    variant: "reply",
    defaultExpanded: true,
    shortcut: false
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    mode: "field",
    modelValue: "<p>Rich text as a form field</p>",
    shortcut: false
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Field mode with \`preset="document"\`, for page content such as the "Login unavailable" message. The HTML from \`v-model\` is shown under the editor, so you can see headings and alignment round-trip.'
      }
    }
  },
  render: () => ({
    components: {
      FuTextComposer
    },
    setup() {
      const html = ref('<h2>Login is paused</h2>' + '<p>We\\'re doing <strong>scheduled maintenance</strong> and will be back shortly.</p>' + '<ul><li><p>Your data is safe</p></li><li><p>No action is needed</p></li></ul>' + '<p style="text-align: center">Questions? <a target="_blank" rel="noopener noreferrer nofollow" href="mailto:help@skkido.com">help@skkido.com</a></p>');
      return {
        html
      };
    },
    template: \`
      <div style="max-width: 640px; display: flex; flex-direction: column; gap: 12px">
        <FuTextComposer
          v-model="html"
          mode="field"
          preset="document"
          placeholder="What people see while login is off…"
          :shortcut="false"
        />
        <pre style="margin: 0; padding: 12px; font-size: 12px; white-space: pre-wrap; word-break: break-all; border-radius: 8px; background: var(--fu-surface-background); color: var(--fu-color-text-secondary)">{{ html }}</pre>
      </div>
    \`
  })
}`,...r.parameters?.docs?.source}}};const c=["Comment","Note","Reply","Field","Document"];export{e as Comment,r as Document,a as Field,t as Note,o as Reply,c as __namedExportsOrder,p as default};
