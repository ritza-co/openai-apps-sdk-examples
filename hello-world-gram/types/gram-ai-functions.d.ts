declare module "@gram-ai/functions/mcp" {
  export const withGram: (...args: any[]) => Promise<any>;
  export const fromGram: (...args: any[]) => any;
}

declare module "@gram-ai/functions/build" {
  export const defineConfig: <T extends Record<string, unknown>>(
    config: T,
  ) => T;
}
