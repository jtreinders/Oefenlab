// Canonieke .mjs en gegenereerde .js staan één mapniveau uit elkaar.
const moduleRoot = new URL('./', import.meta.url);
export const labRoot = moduleRoot.pathname.endsWith('/browser/') ? new URL('../', moduleRoot) : moduleRoot;
