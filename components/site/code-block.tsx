import { CopyButton } from "./copy-button";

/** The shared inset code recipe with its copy action in the reserved column. */
export function CodeBlock({ code, title = "Copy code" }: { code: string; title?: string }) {
  return (
    <div className="st-code">
      <pre tabIndex={0}><code>{code}</code></pre>
      <span className="code-copy"><CopyButton text={code} title={title} /></span>
    </div>
  );
}
