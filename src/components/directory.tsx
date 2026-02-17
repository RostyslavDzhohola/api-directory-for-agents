"use client";

import * as React from "react";
import Link from "next/link";

import { apis, authTypes, categories, type AuthType, type ApiCategory } from "@/data/apis";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function labelForAuth(auth: AuthType) {
  return authTypes.find((a) => a.value === auth)?.label ?? auth;
}

function labelForCategory(category: ApiCategory) {
  return categories.find((c) => c.value === category)?.label ?? category;
}

export function Directory() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<ApiCategory | "all">("all");
  const [auth, setAuth] = React.useState<AuthType | "all">("all");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();

    return apis
      .filter((api) => (category === "all" ? true : api.category === category))
      .filter((api) => (auth === "all" ? true : api.auth === auth))
      .filter((api) => {
        if (!q) return true;
        const haystack = [
          api.name,
          api.tagline,
          api.description,
          api.pricingNotes,
          api.whyAgentsUseIt.join(" "),
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });
  }, [query, category, auth]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex-1">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: ‘browser’, ‘payments’, ‘approve’, ‘calendar’…"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
          <Select
            value={category}
            onValueChange={(v) => setCategory(v as ApiCategory | "all")}
          >
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={auth} onValueChange={(v) => setAuth(v as AuthType | "all")}>
            <SelectTrigger className="w-full sm:w-[160px]">
              <SelectValue placeholder="Auth" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All auth</SelectItem>
              {authTypes.map((a) => (
                <SelectItem key={a.value} value={a.value}>
                  {a.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <p>
          Showing <span className="text-foreground">{filtered.length}</span> of{" "}
          <span className="text-foreground">{apis.length}</span>
        </p>
        <button
          className="underline underline-offset-4 hover:text-foreground"
          onClick={() => {
            setQuery("");
            setCategory("all");
            setAuth("all");
          }}
          type="button"
        >
          Reset
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((api) => (
          <Link key={api.slug} href={`/apis/${api.slug}`} className="group">
            <Card className="h-full transition-colors group-hover:border-foreground/30">
              <CardHeader className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="text-lg leading-snug">{api.name}</CardTitle>
                  <Badge variant="secondary">{labelForAuth(api.auth)}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{api.tagline}</p>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <Badge variant="outline">{labelForCategory(api.category)}</Badge>
                <span className="text-sm text-muted-foreground group-hover:text-foreground">
                  View →
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border bg-card p-6 text-sm text-muted-foreground">
          No matches. Try a broader query or reset filters.
        </div>
      ) : null}
    </section>
  );
}
