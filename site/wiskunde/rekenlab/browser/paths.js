// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Canonieke .js en gegenereerde .js staan één mapniveau uit elkaar.
const moduleRoot = new URL('./', import.meta.url);
export const labRoot = moduleRoot.pathname.endsWith('/browser/') ? new URL('../', moduleRoot) : moduleRoot;
