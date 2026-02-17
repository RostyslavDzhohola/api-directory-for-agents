import Link from "next/link";
import { Directory } from "@/components/directory";
import { Separator } from "@/components/ui/separator";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <header className="space-y-5">
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            A directory of APIs designed for agent workflows.
          </p>
          <h1 className="text-4xl leading-tight tracking-tight sm:text-5xl">
            API Directory for Agents
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
            A README-like marketplace of agent-power APIs: search, messaging,
            browsers, shipping, payments, and ops. Built to help an agent pick the
            right integration quickly.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm">
          <Link
            className="underline underline-offset-4 hover:text-foreground"
            href="/"
          >
            Directory
          </Link>
          <span className="text-muted-foreground">·</span>
          <a
            className="underline underline-offset-4 hover:text-foreground"
            href="https://github.com/shadcn-ui/ui"
            target="_blank"
            rel="noreferrer"
          >
            UI: shadcn/ui
          </a>
          <span className="text-muted-foreground">·</span>
          <a
            className="underline underline-offset-4 hover:text-foreground"
            href="https://nextjs.org/"
            target="_blank"
            rel="noreferrer"
          >
            Next.js
          </a>
        </div>
      </header>

      <Separator className="my-10" />

      <Directory />

      <footer className="mt-16 text-xs text-muted-foreground">
        v1 is local-data only. Add entries in{" "}
        <code className="rounded bg-muted px-1 py-0.5">src/data/apis.ts</code>.
      </footer>
    </main>
  );
}
