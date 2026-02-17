import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-3xl tracking-tight">Not found</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        That API entry doesn’t exist (yet).
      </p>
      <Link
        href="/"
        className="mt-6 inline-block underline underline-offset-4 hover:text-foreground"
      >
        Back to directory
      </Link>
    </main>
  );
}
