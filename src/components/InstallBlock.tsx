import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { CopyIcon, CheckIcon, SquareTerminal } from "lucide-react";

const PACKAGE_MANAGERS = {
  bun: "bun add ravenmux",
  npm: "npm install ravenmux",
  yarn: "yarn add ravenmux",
  pnpm: "pnpm add ravenmux",
} as const;

type PackageManager = keyof typeof PACKAGE_MANAGERS;

interface InstallBlockProps {
  className?: string;
}

export function InstallBlock({ className }: InstallBlockProps) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<PackageManager>("bun");

  const handleCopy = async () => {
    await navigator.clipboard.writeText(PACKAGE_MANAGERS[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={cn(
        "relative rounded-lg overflow-hidden border border-border",
        "bg-zinc-950 dark:bg-zinc-950",
        className
      )}
    >
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as PackageManager)} className="w-full">
        <div className="flex items-center justify-between gap-4 px-4 pt-3 pb-2 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <SquareTerminal
              className="size-4 text-zinc-500 shrink-0"
              aria-hidden
            />
            <TabsList className="h-8 bg-transparent p-0 gap-0 border-none shadow-none">
            {(Object.keys(PACKAGE_MANAGERS) as PackageManager[]).map((pm) => (
              <TabsTrigger
                key={pm}
                value={pm}
                className={cn(
                  "h-7 px-3 rounded-md text-xs font-medium transition-colors",
                  "bg-transparent text-zinc-400 hover:text-zinc-200",
                  "data-active:bg-zinc-800 data-active:text-white"
                )}
              >
                {pm}
              </TabsTrigger>
            ))}
          </TabsList>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors"
            aria-label="Copy"
          >
            {copied ? (
              <CheckIcon className="size-4 text-emerald-400" />
            ) : (
              <CopyIcon className="size-4" />
            )}
          </button>
        </div>
        <div className="px-4 py-3">
          {(Object.entries(PACKAGE_MANAGERS) as [PackageManager, string][]).map(([pm, cmd]) => (
            <TabsContent key={pm} value={pm} className="mt-0">
              <pre className="text-sm font-mono text-zinc-100 overflow-x-auto">
                <code>{cmd}</code>
              </pre>
            </TabsContent>
          ))}
        </div>
      </Tabs>
    </div>
  );
}
