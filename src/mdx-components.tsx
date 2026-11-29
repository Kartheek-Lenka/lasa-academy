/**
 * @next/mdx resolves `next-mdx-import-source-file` to this module before
 * falling back to @mdx-js/react. Keeping it framework-free avoids a client
 * provider context in server-rendered notes.
 */
export function useMDXComponents() {
  return {};
}
