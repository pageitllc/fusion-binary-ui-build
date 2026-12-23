declare const _default: {
  "meta": {
    "theme": {
      "brandColor": "#B83A00",
      "accentColor": "#FFE7D8",
      "textColor": "#141414",
      "questionFont": "Space Grotesk",
      "questionFontSize": "26px"
    },
    "presentation": { "mode": "scroll" },
    "pageLayout": { "pageSize": "a4", "orientation": "portrait" }
  },
  "pages": [
    {
      "id": "page-1",
      "name": "Cover",
      "styles": { "backgroundColor": "#FF8A3D", "backgroundImage": "", "backgroundOpacity": 1 },
      "blocks": [
        {
          "id": "block-1",
          "columns": [
            {
              "width": 50,
              "widgets": [
                {
                  "id": "widget-1",
                  "type": "image",
                  "props": {
                    "src": "https://assets.skkido.com/Templates/logo-placeholder.png",
                    "alt": "Logo",
                    "alignment": "left",
                    "imageWidth": 130,
                    "opacity": 100,
                    "borderRadius": 6
                  }
                }
              ]
            },
            {
              "width": 50,
              "widgets": [
                {
                  "id": "widget-2",
                  "type": "text",
                  "props": {
                    "content": "<p style=\"text-align:right\"><span style=\"font-family: Space Grotesk; font-size: 18px; color: #141414;\">Release request</span></p>"
                  }
                }
              ]
            }
          ],
          "backgroundColor": "",
          "backgroundOpacity": 100,
          "backgroundImage": "",
          "contentWidth": "md",
          "paddingTop": 38,
          "paddingBottom": 0
        },
        {
          "id": "block-2",
          "columns": [
            {
              "width": 100,
              "widgets": [
                { "id": "widget-3", "type": "spacer", "props": { "height": 30 } },
                { "id": "widget-4", "type": "text", "props": { "content": "<h1><span style=\"font-family: Space Grotesk; font-size: 80px; color: #141414;\"><strong>3</strong></span></h1>" } },
                { "id": "widget-5", "type": "text", "props": { "content": "<h1><span style=\"font-family: Space Grotesk; font-size: 130px; color: #141414;\"><strong>2</strong></span></h1>" } },
                { "id": "widget-6", "type": "text", "props": { "content": "<h1><span style=\"font-family: Space Grotesk; font-size: 200px; color: #141414;\"><strong>1</strong></span></h1>" } },
                { "id": "widget-7", "type": "text", "props": { "content": "<h1><span style=\"font-family: Space Grotesk; font-size: 250px; color: #141414;\"><strong>Wait.</strong></span></h1>" } },
                { "id": "widget-8", "type": "spacer", "props": { "height": 18 } },
                { "id": "widget-9", "type": "text", "props": { "content": "<p><span style=\"font-family: Space Grotesk; font-size: 24px; color: #141414;\">Fill this in before anything goes live.</span></p>" } },
                { "id": "widget-10", "type": "spacer", "props": { "height": 66 } }
              ]
            }
          ],
          "backgroundColor": "",
          "backgroundOpacity": 100,
          "backgroundImage": "",
          "contentWidth": "md",
          "paddingTop": 0,
          "paddingBottom": 0
        }
      ]
    },
    {
      "id": "page-2",
      "name": "Checked it?",
      "styles": { "backgroundColor": "#FFFFFF", "backgroundImage": "", "backgroundOpacity": 1 },
      "blocks": [
        {
          "id": "block-3",
          "columns": [
            {
              "width": 100,
              "widgets": [
                { "id": "widget-11", "type": "spacer", "props": { "height": 52 } },
                { "id": "widget-12", "type": "text", "props": { "content": "<h1><span style=\"font-family: Space Grotesk; font-size: 96px; color: #141414;\"><strong>Checked it?</strong></span></h1>" } },
                { "id": "widget-13", "type": "spacer", "props": { "height": 18 } },
                { "id": "widget-14", "type": "divider", "props": { "color": "#141414", "thickness": 5, "width": "100%", "styleType": "solid", "alignment": "left", "marginTop": 0, "marginBottom": 0 } },
                { "id": "widget-15", "type": "spacer", "props": { "height": 12 } }
              ]
            }
          ],
          "backgroundColor": "",
          "backgroundOpacity": 100,
          "backgroundImage": "",
          "contentWidth": "md",
          "paddingTop": 0,
          "paddingBottom": 0
        },
        {
          "id": "block-4",
          "columns": [
            { "width": 14, "widgets": [ { "id": "widget-16", "type": "text", "props": { "content": "<h1><span style=\"font-family: Space Grotesk; font-size: 62px; color: #B83A00;\"><strong>1</strong></span></h1>" } } ] },
            {
              "width": 86,
              "widgets": [
                {
                  "id": "widget-17",
                  "type": "question",
                  "props": { "questionType": "short_text", "label": "<p><strong>What’s changing?</strong></p>", "placeholder": "", "required": true, "options": [], "value": null, "conditions": [], "conditionLogic": "all" }
                }
              ]
            }
          ],
          "backgroundColor": "",
          "backgroundOpacity": 100,
          "backgroundImage": "",
          "contentWidth": "md",
          "paddingTop": 16,
          "paddingBottom": 0
        },
        {
          "id": "block-5",
          "columns": [
            { "width": 14, "widgets": [ { "id": "widget-18", "type": "text", "props": { "content": "<h1><span style=\"font-family: Space Grotesk; font-size: 62px; color: #B83A00;\"><strong>2</strong></span></h1>" } } ] },
            {
              "width": 86,
              "widgets": [
                {
                  "id": "widget-19",
                  "type": "question",
                  "props": {
                    "questionType": "single_choice",
                    "label": "<p><strong>Has it been tested?</strong></p>",
                    "placeholder": "",
                    "required": true,
                    "options": [ { "id": 1, "text": "Yes" }, { "id": 2, "text": "Partly" }, { "id": 3, "text": "No" } ],
                    "value": null,
                    "conditions": [],
                    "conditionLogic": "all"
                  }
                }
              ]
            }
          ],
          "backgroundColor": "",
          "backgroundOpacity": 100,
          "backgroundImage": "",
          "contentWidth": "md",
          "paddingTop": 16,
          "paddingBottom": 0
        },
        {
          "id": "block-6",
          "columns": [
            { "width": 14, "widgets": [ { "id": "widget-20", "type": "text", "props": { "content": "<h1><span style=\"font-family: Space Grotesk; font-size: 62px; color: #B83A00;\"><strong>3</strong></span></h1>" } } ] },
            {
              "width": 86,
              "widgets": [
                {
                  "id": "widget-21",
                  "type": "question",
                  "props": { "questionType": "date", "label": "<p><strong>When should it go out?</strong></p>", "placeholder": "", "required": true, "options": [], "value": null, "conditions": [], "conditionLogic": "all" }
                }
              ]
            }
          ],
          "backgroundColor": "",
          "backgroundOpacity": 100,
          "backgroundImage": "",
          "contentWidth": "md",
          "paddingTop": 16,
          "paddingBottom": 0
        },
        {
          "id": "block-7",
          "columns": [ { "width": 100, "widgets": [ { "id": "widget-22", "type": "spacer", "props": { "height": 24 } } ] } ],
          "backgroundColor": "",
          "backgroundOpacity": 100,
          "backgroundImage": "",
          "contentWidth": "md",
          "paddingTop": 0,
          "paddingBottom": 0
        }
      ]
    },
    {
      "id": "page-3",
      "name": "Plan B?",
      "styles": { "backgroundColor": "#FFE7D8", "backgroundImage": "", "backgroundOpacity": 1 },
      "blocks": [
        {
          "id": "block-8",
          "columns": [
            {
              "width": 100,
              "widgets": [
                { "id": "widget-23", "type": "spacer", "props": { "height": 52 } },
                { "id": "widget-24", "type": "text", "props": { "content": "<h1><span style=\"font-family: Space Grotesk; font-size: 96px; color: #141414;\"><strong>Plan B?</strong></span></h1>" } },
                { "id": "widget-25", "type": "spacer", "props": { "height": 18 } },
                { "id": "widget-26", "type": "divider", "props": { "color": "#141414", "thickness": 5, "width": "100%", "styleType": "solid", "alignment": "left", "marginTop": 0, "marginBottom": 0 } },
                { "id": "widget-27", "type": "spacer", "props": { "height": 12 } }
              ]
            }
          ],
          "backgroundColor": "",
          "backgroundOpacity": 100,
          "backgroundImage": "",
          "contentWidth": "md",
          "paddingTop": 0,
          "paddingBottom": 0
        },
        {
          "id": "block-9",
          "columns": [
            { "width": 14, "widgets": [ { "id": "widget-28", "type": "text", "props": { "content": "<h1><span style=\"font-family: Space Grotesk; font-size: 62px; color: #B83A00;\"><strong>4</strong></span></h1>" } } ] },
            {
              "width": 86,
              "widgets": [
                {
                  "id": "widget-29",
                  "type": "question",
                  "props": { "questionType": "long_text", "label": "<p><strong>How do we undo it if it goes wrong?</strong></p>", "placeholder": "", "required": true, "options": [], "value": null, "conditions": [], "conditionLogic": "all" }
                }
              ]
            }
          ],
          "backgroundColor": "",
          "backgroundOpacity": 100,
          "backgroundImage": "",
          "contentWidth": "md",
          "paddingTop": 16,
          "paddingBottom": 0
        },
        {
          "id": "block-10",
          "columns": [
            { "width": 14, "widgets": [ { "id": "widget-30", "type": "text", "props": { "content": "<h1><span style=\"font-family: Space Grotesk; font-size: 62px; color: #B83A00;\"><strong>5</strong></span></h1>" } } ] },
            {
              "width": 86,
              "widgets": [
                {
                  "id": "widget-31",
                  "type": "question",
                  "props": {
                    "questionType": "single_choice",
                    "label": "<p><strong>Who needs to know?</strong></p>",
                    "placeholder": "",
                    "required": true,
                    "options": [ { "id": 1, "text": "Just us" }, { "id": 2, "text": "Clients" }, { "id": 3, "text": "Everyone" } ],
                    "value": null,
                    "conditions": [],
                    "conditionLogic": "all"
                  }
                }
              ]
            }
          ],
          "backgroundColor": "",
          "backgroundOpacity": 100,
          "backgroundImage": "",
          "contentWidth": "md",
          "paddingTop": 16,
          "paddingBottom": 0
        },
        {
          "id": "block-11",
          "columns": [
            { "width": 14, "widgets": [ { "id": "widget-32", "type": "text", "props": { "content": "<h1><span style=\"font-family: Space Grotesk; font-size: 62px; color: #B83A00;\"><strong>6</strong></span></h1>" } } ] },
            {
              "width": 86,
              "widgets": [
                {
                  "id": "widget-33",
                  "type": "question",
                  "props": { "questionType": "short_text", "label": "<p><strong>Signed off by</strong></p>", "placeholder": "", "required": true, "options": [], "value": null, "conditions": [], "conditionLogic": "all" }
                }
              ]
            }
          ],
          "backgroundColor": "",
          "backgroundOpacity": 100,
          "backgroundImage": "",
          "contentWidth": "md",
          "paddingTop": 16,
          "paddingBottom": 0
        },
        {
          "id": "block-12",
          "columns": [
            {
              "width": 100,
              "widgets": [
                { "id": "widget-34", "type": "divider", "props": { "color": "#141414", "thickness": 1, "width": "100%", "styleType": "solid", "alignment": "left", "marginTop": 0, "marginBottom": 0 } },
                { "id": "widget-35", "type": "spacer", "props": { "height": 12 } },
                { "id": "widget-36", "type": "text", "props": { "content": "<p><span style=\"font-family: Space Grotesk; font-size: 14px; color: #141414;\">[Your business name] · [Email] · [Phone]</span></p>" } }
              ]
            }
          ],
          "backgroundColor": "",
          "backgroundOpacity": 100,
          "backgroundImage": "",
          "contentWidth": "md",
          "paddingTop": 16,
          "paddingBottom": 34
        }
      ]
    }
  ]
}
;

export default _default;
