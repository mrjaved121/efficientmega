import Link from "next/link";
import "./globals.css";

// Fallback 404 for requests outside a locale segment (the proxy normally redirects these).
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="grid min-h-screen place-items-center bg-background p-6 font-sans">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary">Page not found</h1>
          <p className="mt-3 text-muted-foreground">The page you are looking for does not exist.</p>
          <Link
            href="/en"
            className="mt-6 inline-block rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground"
          >
            Back to home
          </Link>
        </div>
      </body>
    </html>
  );
}
