// The real root layout lives in app/[locale]/layout.tsx (it renders <html> with lang/dir).
// This pass-through exists so app/not-found.tsx can handle non-localised 404s.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
