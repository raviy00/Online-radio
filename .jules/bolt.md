# Bolt Journal

## 2025-06-15 - Dynamic Imports for Next.js Below-The-Fold Components
**Learning:** `next/dynamic` works for optimizing initial bundle size and load time by splitting code into separate chunks for below-the-fold components like Contact, News, Podcasts, Player, and Schedule, but we need to correctly implement dynamic imports in a Client or Server Component setting. `ssr: false` is not supported in Server Components, so if `app/page.tsx` is a Server Component, we should either just use standard `next/dynamic` without `ssr: false` or keep `ssr: false` in Client Components only.

Since all our components are `"use client"`, importing them dynamically in a Server Component (`app/page.tsx`) still works via Next.js's native SSR for client components, or we can use standard dynamic importing to create separate chunks. Wait, standard `next/dynamic` actually creates separate chunks which helps with loading.
