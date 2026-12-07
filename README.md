# BGDCARS Detailing — sajt

Premium sajt za auto detailing studio **BGD Cars Detailing** iz Beograda.
Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · next-intl (sr/en) · MDX blog.

- Dvojezično: srpski (latinica, podrazumevani) na `/sr`, engleski na `/en`, sa prevedenim putanjama (`/sr/cenovnik` ↔ `/en/pricing`).
- Svi sadržaji (usluge, cene, FAQ, recenzije, galerija, partneri, kontakt) su u `/data`, a tekstovi interfejsa u `/messages`. Komponente ne treba dirati da biste promenili sadržaj.
- Sve stranice se generišu statički (SSG), pa je sajt brz i jeftin za hosting.

---

## 1. Pokretanje lokalno

Potrebno: **Node.js 20+** (testirano na 22).

```bash
npm install
npm run dev          # razvoj: http://localhost:3000
npm run build        # produkcijski build (mora proći bez grešaka)
npm run start        # pokreće produkcijski build
npm run lint         # ESLint
npm run typecheck    # TypeScript provera
npm run placeholders # ponovo generiše placeholder slike koje nedostaju
```

Kopirajte `.env.example` u `.env.local` i popunite ono što vam treba (vidi odeljak 7).

---

## 2. Struktura projekta

```
app/[locale]/          stranice (početna, o-nama, usluge, cenovnik, galerija, auto-klub, blog, kontakt)
app/api/booking/       API ruta za slanje forme na email (Resend ili Formspree)
app/sitemap.ts         sitemap.xml sa hreflang alternativama
app/robots.ts          robots.txt
components/layout/     Header, Footer, mobilni meni, prekidač jezika, plutajuća dugmad
components/sections/   sekcije stranica (Hero, kalkulator, galerija, forma…)
components/ui/         osnovni elementi (dugmad, naslovi, accordion, brojač…)
content/blog/sr|en/    blog članci (MDX)
data/                  SAV SADRŽAJ: usluge, cene, FAQ, recenzije, galerija, partneri, kontakt
messages/sr.json|en.json  prevodi interfejsa
i18n/                  podešavanje jezika i prevedenih putanja
lib/                   SEO, JSON-LD, blog, šema forme
public/                slike
```

---

## 3. Kako menjati sadržaj

| Šta menjate | Fajl |
|---|---|
| Telefon, email, adresa, radno vreme, mreže, koordinate, hero video | `data/site.ts` |
| Brojke na početnoj (500+, godine iskustva…) | `data/site.ts` → `stats` |
| Usluge (opis, koraci, trajanje, „od" cena, istaknute na početnoj) | `data/services.ts` |
| Cenovnik i kalkulator | `data/pricing.ts` |
| FAQ (prvih 5 ide na početnu) | `data/faq.ts` |
| Recenzije | `data/reviews.ts` |
| Galerija | `data/gallery.ts` |
| Pre/posle klizač | `data/before-after.ts` |
| Partneri u footeru | `data/partners.ts` |
| Marke automobila u traci | `data/brands.ts` |
| Tim i fotografije studija | `data/team.ts` |
| Auto Klub (fotografije, linkovi) | `data/club.ts` |
| Svi ostali tekstovi (naslovi, dugmad, forma, SEO opisi) | `messages/sr.json` i `messages/en.json` |

Tekst koji postoji na oba jezika piše se kao `{ sr: "…", en: "…" }`.

### Cene
U `data/pricing.ts` svaka stavka ima jedan od tri tipa cene:

```ts
price: { type: "bySize", small: 130, medium: 150, large: 180 } // različito po veličini
price: { type: "from", amount: 250 }                            // "od €250"
price: { type: "fixed", amount: 60 }                             // ista za sve
```

Grupa sa `exclusive: true` (npr. nivoi poliranja) u kalkulatoru dozvoljava izbor samo jedne stavke.
„Od" cena na karticama usluga je posebno polje `priceFrom` u `data/services.ts` (`null` = „Cena na upit").

### Recenzije
`data/reviews.ts` trenutno sadrži **privremene (placeholder) recenzije** označene sa `TODO` — zamenite ih pravim Google recenzijama. Kada znate tačan broj Google recenzija, upišite ga u `data/site.ts` → `rating.count`; tek tada se ocena šalje u schema.org (rich snippet).

### Nova usluga
Dodajte objekat u niz `services` u `data/services.ts` (slug postaje URL: `/sr/usluge/<slug>`), dodajte sliku u `public/images/services/<slug>.jpg` i, po želji, stavku u `data/pricing.ts`. Stranica, sitemap, footer i forma se ažuriraju automatski.

---

## 4. Kako dodati blog post

1. Napravite fajl `content/blog/sr/<slug>.mdx` (i isti `<slug>.mdx` u `content/blog/en/` za engleski — slug mora biti isti na oba jezika).
2. Na vrhu fajla dodajte frontmatter:

```mdx
---
title: "Naslov članka"
description: "Kratak opis za karticu i Google (do ~160 karaktera)."
date: "2026-11-15"
image: "/images/blog/<slug>.jpg"
imageAlt: "Opis slike"
---

Tekst članka u **Markdown-u**. Podržani su naslovi (##), liste, tabele i linkovi,
npr. [keramička zaštita](/sr/usluge/keramicka-zastita).
```

3. Ubacite naslovnu sliku u `public/images/blog/` (16:9, npr. 1600×900).

Vreme čitanja se računa automatski. Članci se sortiraju po datumu (najnoviji prvi) i ulaze u sitemap.

---

## 5. Slike — šta treba ubaciti i gde

Trenutno su sve slike **tamni placeholderi** (generisani skriptom `npm run placeholders`). Zamenite ih pravim fotografijama **sa istim imenom fajla** (ili promenite putanju u `/data`). `next/image` automatski pravi WebP/AVIF i odgovarajuće veličine; ipak, preporuka je da originali budu JPG do ~500 KB.

| Folder | Fajlovi | Preporučena veličina |
|---|---|---|
| `public/images/hero/` | `hero.jpg` (opciono `hero.mp4` — vidi ispod) | 2400×1350, tamna, sjajan auto |
| `public/images/services/` | `keramicka-zastita.jpg`, `poliranje.jpg`, `dubinsko-pranje.jpg`, `detailing-eksterijera.jpg`, `detailing-enterijera.jpg`, `polimerizacija-farova.jpg`, `pranje-motora.jpg`, `ppf-folija.jpg` | 1600×1000 |
| `public/gallery/` | `g-01.jpg` … `g-18.jpg` (lista i kategorije u `data/gallery.ts`; prvih 6 ide u Instagram sekciju) | bilo koja; upišite tačne `width`/`height` |
| `public/before-after/` | `poliranje-before.jpg` / `poliranje-after.jpg`, `farovi-before.jpg` / `farovi-after.jpg`, `enterijer-before.jpg` / `enterijer-after.jpg` | 1600×1000 — par mora imati **isti kadar i dimenzije** |
| `public/images/about/` | `studio-1.jpg`, `studio-2.jpg`, `studio-3.jpg`, `team-1.jpg`, `team-2.jpg` | studio 1600×1100, tim 900×1100 (portret) |
| `public/images/club/` | `meet-1.jpg` … `meet-6.jpg` (dimenzije u `data/club.ts`) | 1400×1000 (svaka treća 1400×1700) |
| `public/images/blog/` | `vosak-ili-keramika.jpg`, `pranje-posle-poliranja.jpg`, `zasto-farovi-zute.jpg` | 1600×900 |
| `public/images/og/` | `og-default.jpg` — slika za deljenje na mrežama | tačno 1200×630 |
| `public/partners/` | logoi partnera (PNG/WebP, providna pozadina), pa u `data/partners.ts` dodajte `logo: "/partners/ime.png"` | ~400×200 |
| `public/brands/` | opciono sopstveni logoi marki (podrazumevano se koriste SVG ikonice iz paketa `simple-icons`); u `data/brands.ts` dodajte `logo: "/brands/ime.svg"` | SVG ili PNG, visina ~80 px |
| `app/` | `icon.png` (64×64) i `apple-icon.png` (180×180) — favicon | kvadrat |

**Hero video:** ubacite `public/images/hero/hero.mp4` (H.264, bez zvuka, do ~4 MB, 10–20 s u petlji) i u `data/site.ts` postavite `hero.video: "/images/hero/hero.mp4"`. Slika `hero.jpg` ostaje kao poster dok se video učitava.

---

## 6. Forma za zakazivanje

- Dugme **„Pošalji preko WhatsApp-a"** uvek radi: pravi formatiranu poruku i otvara `wa.me/381677671862` sa popunjenim tekstom.
- Kalkulator na cenovniku („Zakaži ovu kombinaciju") i dugme „Zakaži termin" na stranici usluge automatski popunjavaju formu (veličina, usluge, napomena sa procenom).
- Validacija: `react-hook-form` + `zod` (šema u `lib/booking.ts`, ista se koristi i na serveru).

### Uključivanje slanja na email (opciono)
Kada je `BOOKING_PROVIDER` postavljen, u formi se pojavljuje i dugme **„Pošalji na email"**.

**Resend** (preporuka):
```
BOOKING_PROVIDER=resend
RESEND_API_KEY=re_xxx
RESEND_FROM="BGD Cars Detailing <zakazivanje@vasdomen.rs>"   # domen mora biti verifikovan u Resend-u
BOOKING_TO_EMAIL=bgdcars1@gmail.com
```

**Formspree:**
```
BOOKING_PROVIDER=formspree
FORMSPREE_FORM_ID=xyzabcd
```

Posle promene env varijabli na Vercelu uradite **Redeploy** (vrednost se čita pri build-u).

---

## 7. Deploy na Vercel

1. Postavite projekat na GitHub (`git init`, commit, push).
2. Na [vercel.com](https://vercel.com) → **Add New → Project** → izaberite repozitorijum. Framework se prepoznaje automatski (Next.js), podešavanja ostaju podrazumevana.
3. U **Settings → Environment Variables** dodajte:
   - `NEXT_PUBLIC_SITE_URL` = vaš domen, npr. `https://www.bgdcarsdetailing.rs` (koristi se za canonical, hreflang, sitemap i Open Graph; bez njega se koristi Vercel produkcijski URL)
   - po želji varijable za email formu (odeljak 6)
4. **Deploy.** Za sopstveni domen: **Settings → Domains**.
5. Posle objave prijavite `https://vas-domen/sitemap.xml` u Google Search Console.

---

## 8. SEO i performanse

- Metadata (title, description, Open Graph, Twitter) za svaku stranicu na oba jezika, canonical i `hreflang` (sr, en, x-default).
- JSON-LD: `AutoWash` (LocalBusiness) sa adresom, telefonom, radnim vremenom, koordinatama, cenama usluga i ocenom; `Service` na stranicama usluga, `FAQPage`, `BlogPosting`, `BreadcrumbList`.
- `sitemap.xml` sa alternativnim jezicima, `robots.txt`, `manifest.webmanifest`.
- Lighthouse (mobilni, produkcijski build sa placeholder slikama): početna 98 / 100 / 100 / 100; cenovnik i kontakt 100 u svim kategorijama; ostale stranice 90+ performanse i 100 pristupačnost / best practices / SEO. Da ostane tako: kompresujte prave fotografije pre ubacivanja.
- Pristupačnost: alt tekstovi, kontrast, navigacija tastaturom (klizač, tabovi, lightbox, meni), aria oznake, „Preskoči na sadržaj", poštuje `prefers-reduced-motion`.

---

## 9. Pre objavljivanja — proverite (TODO)

- [ ] `data/reviews.ts` — zameniti placeholder recenzije pravim Google recenzijama
- [ ] `data/site.ts` — tačne **koordinate** studija i **poštanski broj**
- [ ] `data/site.ts` — tačan **broj godina iskustva** (`stats`) i **broj Google recenzija** (`rating.count`)
- [ ] `data/team.ts` — prava imena, uloge i fotografije tima
- [ ] `data/services.ts` — proveriti trajanja usluga i cene „na upit" (PPF, pranje motora). Keramika na kartici je „od €120" kako je traženo, iako je u cenovniku 12-mesečni paket za mali auto €100
- [ ] `data/club.ts` — dodati poseban Instagram profil Auto Kluba ako postoji
- [ ] Sve slike iz odeljka 5
- [ ] `NEXT_PUBLIC_SITE_URL` na Vercelu

---

© 2026 BGDCARS DETAILING | Made by [Djurke23](https://djurke23.github.io/portfolio/)
