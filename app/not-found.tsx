import Link from "next/link";

// Prikazuje se za putanje van podržanih jezika.
export default function GlobalNotFound() {
  return (
    <html lang="sr">
      <body className="grid min-h-screen place-items-center bg-ink p-8 text-center text-neutral-200">
        <div>
          <p className="text-6xl font-bold text-white">404</p>
          <p className="mt-4 text-neutral-400">Stranica nije pronađena · Page not found</p>
          <Link href="/sr" className="mt-8 inline-block rounded-full bg-accent px-7 py-3 text-sm font-semibold text-white uppercase">
            BGDCARS Detailing
          </Link>
        </div>
      </body>
    </html>
  );
}
