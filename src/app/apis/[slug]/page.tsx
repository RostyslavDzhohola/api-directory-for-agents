import Link from "next/link";
import { notFound } from "next/navigation";

import { apis, authTypes, categories } from "@/data/apis";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function generateStaticParams() {
  return apis.map((a) => ({ slug: a.slug }));
}

function labelFor(slug: string, items: { value: string; label: string }[]) {
  return items.find((i) => i.value === slug)?.label ?? slug;
}

export default function ApiDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const api = apis.find((a) => a.slug === params.slug);
  if (!api) return notFound();

  const categoryLabel = labelFor(api.category, categories);
  const authLabel = labelFor(api.auth, authTypes);

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <div className="mb-8 flex items-center justify-between gap-3">
        <Link
          href="/"
          className="text-sm underline underline-offset-4 hover:text-foreground"
        >
          ← Back to directory
        </Link>

        <div className="flex items-center gap-2">
          <Badge variant="outline">{categoryLabel}</Badge>
          <Badge variant="secondary">{authLabel}</Badge>
        </div>
      </div>

      <header className="space-y-3">
        <h1 className="text-4xl tracking-tight">{api.name}</h1>
        <p className="text-lg text-muted-foreground">{api.tagline}</p>
      </header>

      <Separator className="my-10" />

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>What it does</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-relaxed text-muted-foreground">
            {api.description}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Why agents use it</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {api.whyAgentsUseIt.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Auth</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">{authLabel}</span>
              </p>
              <p className="mt-2">
                In v1 we keep this simple: choose the integration based on the
                auth method an agent can set up quickly.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pricing notes</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {api.pricingNotes}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Links</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              {api.links.map((l) => (
                <li key={l.href}>
                  <a
                    className="underline underline-offset-4 hover:text-foreground"
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {l.label}
                  </a>
                  <span className="ml-2 text-muted-foreground">{l.href}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Example agent actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {api.agentActions.map((ex) => (
              <div key={ex.title} className="space-y-1">
                <p className="text-sm font-medium">{ex.title}</p>
                <pre className="overflow-x-auto rounded-md border bg-muted/40 p-3 text-xs leading-relaxed">
                  {ex.prompt}
                </pre>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <footer className="mt-12 text-xs text-muted-foreground">
        Want to add or edit this entry? Update{" "}
        <code className="rounded bg-muted px-1 py-0.5">src/data/apis.ts</code>.
      </footer>
    </main>
  );
}
