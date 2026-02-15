import { RavenMuxProvider, SocialLink, ShareButton } from "ravenmux/react";
import { Example } from "@/components/example";
import { CodeBlock } from "@/components/CodeBlock";
import { PROFILE, SHARE_DEMO_URL } from "@/lib/profile";
import { PropTable } from "@/components/PropTable";

export function ComponentsPage() {
  return (
    <article className="prose prose-neutral dark:prose-invert max-w-none">
      <h1 className="text-3xl font-bold tracking-tight mb-6">
        Components
      </h1>
      <p className="text-muted-foreground mb-8">
        RavenMux provides React components for social links and share buttons. Use the convenience wrappers for simple cases, or compound components for full control.
      </p>

      {/* RavenMuxProvider */}
      <section id="ravenmux-provider" className="scroll-mt-24">
        <h2 className="text-xl font-semibold mt-12 mb-4">RavenMuxProvider</h2>
        <p>
          Wraps your app to provide global theme, className, and icon overrides for all RavenMux components.
        </p>
        <CodeBlock
          code={`import { RavenMuxProvider } from "ravenmux/react";

<RavenMuxProvider theme="dark" className="rounded-lg">
  <YourApp />
</RavenMuxProvider>`}
        />
        <h3 className="text-base font-medium mt-4 mb-2">Props</h3>
        <PropTable
          rows={[
            { name: "theme", type: "'light' | 'dark' | Theme", description: "Global theme for all components" },
            { name: "className", type: "string", description: "Tailwind classes applied to all buttons" },
            { name: "icons", type: "Partial<Record<Provider, ReactNode | string>>", description: "Icon overrides for SocialLink" },
            { name: "shareIcons", type: "Partial<Record<string, ReactNode | string>>", description: "Icon overrides for ShareButton" },
          ]}
        />
      </section>

      {/* SocialLink */}
      <section id="social-link" className="scroll-mt-24">
        <h2 className="text-xl font-semibold mt-12 mb-4">SocialLink</h2>
        <p>
          Convenience wrapper for profile links. Combines LinkButton.Root and LinkButton.Button.
        </p>
        <Example title="Live demo">
          <RavenMuxProvider theme="dark">
            <div className="flex gap-3 rounded-lg bg-zinc-900 p-4 w-fit">
              <SocialLink provider="x" username={PROFILE.x} variant="icon" />
              <SocialLink provider="github" username={PROFILE.github} variant="icon" />
              <SocialLink provider="linkedin" username={PROFILE.linkedin} variant="icon" />
            </div>
          </RavenMuxProvider>
        </Example>
        <CodeBlock
          code={`<SocialLink provider="x" username="ravenmux" variant="icon" />
<SocialLink provider="github" username="ravenmux" variant="button" label="GitHub" />`}
        />
        <h3 className="text-base font-medium mt-4 mb-2">Props</h3>
        <PropTable
          rows={[
            { name: "provider", type: "SocialLinkProvider", description: "Required. x, linkedin, github, instagram, facebook, youtube, whatsapp" },
            { name: "username", type: "string", description: "Required. Handle or profile identifier" },
            { name: "variant", type: "'icon' | 'button'", description: "Display variant" },
            { name: "label", type: "string", description: "Label text for button variant" },
            { name: "className", type: "string", description: "Tailwind classes (take precedence)" },
          ]}
        />
      </section>

      {/* ShareButton */}
      <section id="share-button" className="scroll-mt-24">
        <h2 className="text-xl font-semibold mt-12 mb-4">ShareButton</h2>
        <p>
          Convenience wrapper for share actions. Combines Share.Root and Share.Button.
        </p>
        <Example title="Live demo">
          <RavenMuxProvider theme="dark">
            <div className="flex flex-wrap items-center gap-4">
              <div className="rounded-lg bg-zinc-900 p-3 w-fit">
                <ShareButton provider="x" url={SHARE_DEMO_URL} variant="icon" />
              </div>
              <ShareButton provider="linkedin" url={SHARE_DEMO_URL} variant="button" label="Share" />
            </div>
          </RavenMuxProvider>
        </Example>
        <CodeBlock
          code={`<ShareButton provider="x" url="https://example.com" variant="icon" />
<ShareButton provider="linkedin" url="https://example.com" variant="button" label="Share on LinkedIn" />`}
        />
        <h3 className="text-base font-medium mt-4 mb-2">Props</h3>
        <PropTable
          rows={[
            { name: "provider", type: "x | linkedin | whatsapp | email | pinterest | facebook | copy", description: "Required. Share provider" },
            { name: "url", type: "string", description: "Required. URL to share" },
            { name: "text", type: "string", description: "Optional pre-filled text" },
            { name: "variant", type: "'icon' | 'button'", description: "Display variant" },
            { name: "label", type: "string", description: "Label for button variant" },
          ]}
        />
      </section>

      {/* Share (compound) */}
      <section id="share-compound" className="scroll-mt-24">
        <h2 className="text-xl font-semibold mt-12 mb-4">Share (Compound)</h2>
        <p>
          Use Share.Root, Share.Button, Share.Icon, and Share.Label for maximum flexibility.
        </p>
        <CodeBlock
          code={`<Share provider="x" url="https://example.com" theme="dark">
  <Share.Button variant="icon" />
</Share>

<Share provider="linkedin" url="https://example.com">
  <Share.Button variant="button" />
  <Share.Label>Share on LinkedIn</Share.Label>
</Share>`}
        />
        <h3 className="text-base font-medium mt-4 mb-2">Sub-components</h3>
        <ul className="list-disc pl-6 space-y-1">
          <li><code>Share</code> (Root) — provider, url, text, theme, icon, iconSrc</li>
          <li><code>Share.Button</code> — variant, className, style, target, disabled</li>
          <li><code>Share.Icon</code> — className, size</li>
          <li><code>Share.Label</code> — children, className, style</li>
        </ul>
      </section>

      {/* LinkButton (compound) */}
      <section id="link-button" className="scroll-mt-24">
        <h2 className="text-xl font-semibold mt-12 mb-4">LinkButton (Compound)</h2>
        <p>
          Use LinkButton.Root, LinkButton.Button, LinkButton.Icon, and LinkButton.Label for custom layouts.
        </p>
        <CodeBlock
          code={`<LinkButton.Root provider="x" username="ravenmux">
  <LinkButton.Button className="flex items-center gap-2">
    <LinkButton.Icon />
    <LinkButton.Label>Follow on X</LinkButton.Label>
  </LinkButton.Button>
</LinkButton.Root>`}
        />
        <h3 className="text-base font-medium mt-4 mb-2">Sub-components</h3>
        <ul className="list-disc pl-6 space-y-1">
          <li><code>LinkButton.Root</code> — provider, username, theme, icon, iconSrc</li>
          <li><code>LinkButton.Button</code> — variant, className, style, target, disabled</li>
          <li><code>LinkButton.Icon</code> — className, size, color</li>
          <li><code>LinkButton.Label</code> — children, className, style</li>
        </ul>
      </section>

      {/* Core API */}
      <section id="core" className="scroll-mt-24">
        <h2 className="text-xl font-semibold mt-12 mb-4">Core API (Headless)</h2>
        <p>
          Use <code>ravenmux/core</code> for programmatic URL generation without React.
        </p>
        <CodeBlock
          code={`import { share, getProfileUrl } from 'ravenmux/core';

const shareUrl = share('x', { url: 'https://example.com', text: 'Check this!' });
const profileUrl = getProfileUrl('github', 'ravenmux');`}
        />
      </section>
    </article>
  );
}
