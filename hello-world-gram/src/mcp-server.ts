import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

const WIDGET_URI = "ui://widget/hello.html";

const WIDGET_HTML = `<!DOCTYPE html>
<html>
<head>
  <style>
    .hello-widget {
      font-family: system-ui, sans-serif;
      padding: 24px;
      border-radius: 12px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      text-align: center;
    }
    .hello-widget h1 { margin: 0 0 8px 0; font-size: 28px; }
    .hello-widget p { margin: 0; opacity: 0.9; }
  </style>
</head>
<body>
  <div class="hello-widget">
    <h1>👋 Hello, World!</h1>
    <p>This widget is rendered by the OpenAI Apps SDK</p>
  </div>
</body>
</html>`;

// OpenAI-specific metadata that links the tool to the widget
const widgetMeta = {
  "openai/outputTemplate": WIDGET_URI,
  "openai/toolInvocation/invoking": "Loading...",
  "openai/toolInvocation/invoked": "Done!",
  "openai/widgetAccessible": "true",
  "openai/resultCanProduceWidget": "true",
} as const;

export function createHelloServer(): McpServer {
  const server = new McpServer(
    { name: "hello-world", version: "0.1.0" },
    { capabilities: { resources: {}, tools: {} } }
  );

  // Register widget resource
  server.registerResource(
    "hello-widget",
    WIDGET_URI,
    {
      description: "Hello Widget markup",
      mimeType: "text/html+skybridge",
      _meta: widgetMeta,
    },
    async () => ({
      contents: [{
        uri: WIDGET_URI,
        mimeType: "text/html+skybridge",
        text: WIDGET_HTML,
        _meta: widgetMeta,
      }],
    })
  );

  // Register hello tool
  server.registerTool(
    "hello",
    {
      description: "Show a hello world widget",
      inputSchema: {},
      _meta: widgetMeta,
    },
    async () => ({
      content: [{ type: "text", text: "Hello, World!" }],
      _meta: widgetMeta,
    })
  );

  return server;
}
