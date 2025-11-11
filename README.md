
# Karpių Parduotuvė — Pilnas projektas

Turinys:
- Next.js frontend su Tailwind (`pages/`, `components/Store.jsx`)
- Admin CSV import (naudok mygtuką Admin -> įkelk CSV)
- `scrape-to-csv.js` — Node.js skriptas, kuris padeda sugeneruoti `products_import.csv` iš almarijas.lt (adaptuok selektorius)
- API stub `/api/checkout` (pavyzdys, kaip priimti užsakymus)

## Kaip paleisti lokaliai

1. Įrašyk projektą:
```bash
cd karpiu-parduotuve
npm install
npm run dev
```
2. Atidaryk `http://localhost:3000`

## Kaip importuoti produktus

1. Paleisk `scrape-to-csv.js` (reikia `npm i axios cheerio csv-writer`).
2. Gausite `products_import.csv` ir (jei pritaikyta) `public/images/`.
3. Admin režime paspausk `Import CSV` ir įkelk failą.

## Diegimas

Rekomenduojama naudoti Vercel (Next.js palaikymas). Atminkite:
- Nemesk konfidencialių raktų frontende.
- Stripe / Paysera raktus laikyk serverio pusėje (env vars).

