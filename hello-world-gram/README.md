# Hello World - OpenAI Apps SDK on Gram

A minimal example demonstrating an OpenAI App with widget rendering, hosted on [Gram Functions](https://getgram.ai).

## What This Demonstrates

This is the simplest possible OpenAI App that renders a custom widget in ChatGPT. It shows:

1. **MCP Server** - A tool that ChatGPT can call
2. **Widget Resource** - HTML served via `text/html+skybridge` MIME type
3. **OpenAI Metadata** - The `_meta` object that links tools to widgets

## Key Concept: The `_meta` Object

The OpenAI Apps SDK uses metadata annotations to tell ChatGPT how to render widgets:

```typescript
const widgetMeta = {
  "openai/outputTemplate": "ui://widget/hello.html",  // Links tool to widget resource
  "openai/toolInvocation/invoking": "Loading...",     // Status while tool runs
  "openai/toolInvocation/invoked": "Done!",           // Status when complete
  "openai/widgetAccessible": "true",
  "openai/resultCanProduceWidget": "true",
};
```

## Quick Start

```bash
npm install
npm run build
gram auth
gf push
```

Then refresh your connector in ChatGPT: **Settings → Connectors → [Your Connector] → Refresh**

## File Structure

```
hello-world-gram/
├── src/
│   ├── mcp-server.ts   # MCP server with tool + widget (~90 lines)
│   ├── mcp.ts          # Creates server instance
│   ├── gram.ts         # Gram wrapper for deployment
│   └── server.ts       # Local stdio server for testing
├── gram.config.ts
├── package.json
└── tsconfig.json
```

## Local Testing

```bash
npm run dev   # Opens MCP Inspector
```
