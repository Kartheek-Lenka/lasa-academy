declare module '*.mdx' {
  import type { ComponentType } from 'react';

  const MDXContent: ComponentType<{ className?: string }>;
  export default MDXContent;
}
