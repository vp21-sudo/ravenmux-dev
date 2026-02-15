import { CodeBlock } from "@/components/CodeBlock";
import { InstallBlock } from "@/components/InstallBlock";

export function InstallationPage() {
  return (
    <article className="prose prose-neutral dark:prose-invert max-w-none">
      <h1 className="text-3xl font-bold tracking-tight mb-6">
        Installation
      </h1>

      <h2 className="text-xl font-semibold mt-10 mb-4">Published Package</h2>
      <p>
        Install with your preferred package manager:
      </p>
      <InstallBlock className="mt-4" />

      <h2 className="text-xl font-semibold mt-10 mb-4">Local Development (contributors)</h2>
      <p>
        For contributing to RavenMux, link the package locally instead of using the published version:
      </p>
      <ol className="list-decimal pl-6 space-y-4 my-4">
        <li>
          From the <code>ravenmux</code> directory, run:
          <CodeBlock code="bun link" variant="terminal" className="mt-2" />
        </li>
        <li>
          Add to your project&apos;s <code>package.json</code>:
          <CodeBlock code={`"ravenmux": "link:ravenmux"`} className="mt-2" />
        </li>
        <li>
          Install dependencies:
          <CodeBlock code="bun install" variant="terminal" className="mt-2" />
        </li>
      </ol>

      <h2 className="text-xl font-semibold mt-10 mb-4">Import Styles</h2>
      <p>
        Add the RavenMux styles to your app. In your main CSS file (e.g. <code>index.css</code>):
      </p>
      <CodeBlock code={`@import "ravenmux/src/styles/ravenmux.css";`} />

      <h2 className="text-xl font-semibold mt-10 mb-4">Provider Setup</h2>
      <p>
        Wrap your app with <code>RavenMuxProvider</code> to enable global theming (optional but recommended):
      </p>
      <CodeBlock
        code={`import { RavenMuxProvider } from "ravenmux/react";

function App() {
  return (
    <RavenMuxProvider theme="dark">
      <YourApp />
    </RavenMuxProvider>
  );
}`}
      />

      <h2 className="text-xl font-semibold mt-10 mb-4">Requirements</h2>
      <ul className="list-disc pl-6 space-y-1 my-4">
        <li>React 18+</li>
        <li>TypeScript 5+ (for development)</li>
        <li>Tailwind CSS (optional, for styling)</li>
      </ul>
    </article>
  );
}
