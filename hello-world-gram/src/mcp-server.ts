import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import {
  CallToolRequestSchema,
  ListResourcesRequestSchema,
  ListResourceTemplatesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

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

export function createHelloServer(): Server {
  const server = new Server(
    { name: "hello-world", version: "0.1.0" },
    { capabilities: { resources: {}, tools: {} } }
  );

  // List widget resources
  server.setRequestHandler(ListResourcesRequestSchema, async () => ({
    resources: [{
      uri: WIDGET_URI,
      name: "Hello Widget",
      description: "Hello Widget markup",
      mimeType: "text/html+skybridge",
      _meta: widgetMeta,
    }],
  }));

  // Return widget HTML when requested
  server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
    if (request.params.uri !== WIDGET_URI) {
      throw new Error(`Unknown resource: ${request.params.uri}`);
    }
    return {
      contents: [{
        uri: WIDGET_URI,
        mimeType: "text/html+skybridge",
        text: WIDGET_HTML,
        _meta: widgetMeta,
      }],
    };
  });

  // List resource templates (required for Gram to discover resources)
  server.setRequestHandler(ListResourceTemplatesRequestSchema, async () => ({
    resourceTemplates: [{
      uriTemplate: WIDGET_URI,
      name: "Hello Widget",
      description: "Hello Widget markup",
      mimeType: "text/html+skybridge",
      _meta: widgetMeta,
    }],
  }));

  // List available tools
  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [{
      name: "hello",
      description: "Show a hello world widget",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      _meta: widgetMeta,
      annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    }],
  }));

  // Handle tool call
  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    if (request.params.name !== "hello") {
      throw new Error(`Unknown tool: ${request.params.name}`);
    }
    return {
      content: [{ type: "text", text: "Hello, World!" }],
      _meta: widgetMeta,
    };
  });

  return server;
}
