import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { APP_VERSION } from "@/lib/docusort/types";

export const Route = createFileRoute("/about")({ component: AboutPage });

function AboutPage() {
  return (
    <AppShell title="About">
      <div className="mx-auto max-w-4xl px-4 py-10">
        <p className="text-sm">
          <Link to="/" className="text-ink underline-offset-2 hover:underline">
            Home
          </Link>
        </p>
        <h1 className="mt-4 font-display text-4xl">About DocuSort</h1>
        <p className="mt-2 text-sm text-muted">DocuSort v{APP_VERSION}</p>

        <section className="mt-6 space-y-4 text-sm text-muted">
          <div>
            <h2 className="font-display text-2xl text-fg">What is DocuSort?</h2>
            <p className="mt-2">DocuSort is a local-first document organizer that helps you sort, tag, summarize, and find files without uploading your documents to a cloud service.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-fg">How does it work?</h2>
            <p className="mt-2">It reads your files, extracts available text, runs OCR when needed, suggests categories, tags, and summaries, and helps you review the result before exporting a clean organized copy.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-fg">Why use it?</h2>
            <p className="mt-2">DocuSort saves time, reduces clutter, makes files easier to find, and keeps the process private and local by default.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-fg">Who is it for?</h2>
            <p className="mt-2">Students, families, professionals, small businesses, and anyone managing a growing collection of paperwork can benefit from DocuSort.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-fg">AI and privacy</h2>
            <p className="mt-2">SortAI is DocuSort's document-understanding feature. It can use Ollama to run a local AI model on your computer. If Ollama is unavailable, DocuSort continues with cautious local rules and sends uncertain results to review. Document text is not sent to a cloud AI provider.</p>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
