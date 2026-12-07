# Liwayway Admin — Nuxt + Nuxt UI

Admin dashboard template with its own visual identity ("liwayway" is Filipino for dawn):
Sora headings and figures, Figtree for UI, warm stone neutrals, and a soft sunburst on a dusk surface as the signature.
**Nuxt 4 · Vue 3 · Nuxt UI 4 (Reka UI + Tailwind CSS 4) · UTable (TanStack) · UChart (TanStack Charts) · Lucide icons**

**Live demo:** https://waynelazam.github.io/liwayway-admin-nuxt/. Sign in with any email and a 6+ character password.

## Deploy to GitHub Pages

This repo ships with `.github/workflows/deploy.yml`. On every push to `main` it installs, builds and publishes the site.

1. Push this repo to GitHub as **`liwayway-admin-nuxt`** (any name works; the workflow reads it).
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main` (or run the workflow from the Actions tab). The site appears at `https://waynelazam.github.io/liwayway-admin-nuxt/`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000 — sign in with any email + 6-char password
npm run generate   # static SPA in .output/public
```

## What's inside

```
app/
  app.vue                    <UApp> with toasts, layout and page
  app.config.ts              Nuxt UI colors (primary is switched at runtime), component defaults
  router.options.ts          Hash routing so the static build works on any host
  assets/css/main.css        Fonts, status tones, dark-mode tuning, .sunburst
  assets/css/palettes.css    6 generated muted color scales (OKLCH)
  layouts/default.vue        UDashboardGroup + collapsible, resizable UDashboardSidebar + user menu
  layouts/blank.vue          Login and error pages
  middleware/auth.global.ts  Signed-out visitors go to /login
  pages/                     login, dashboard, orders, ui-kit, settings, products, customers, reports,
                             error/[code] (404 · 403 · 500 · 503), [...slug] (unknown URLs → 404)
  components/
    PagePanel.vue            UDashboardPanel + navbar: search, theme picker, notifications
    NotificationsPanel.vue   Bell feed (UPopover on desktop, UDrawer on phones)
    ThemeControls.vue        Theme picker (compact + Settings version with previews)
    StatCard.vue · StatusPill.vue · Skeletons.vue · EmptyPage.vue · AppLogo.vue
  composables/               useAccent (theme color), useSession (mock auth), useFeed (notifications)
  utils/                     orders-api.ts (mock paged/sorted/filtered endpoint), format.ts
```

## Nuxt UI components used

UDashboardGroup, UDashboardSidebar, UDashboardPanel, UDashboardNavbar, UDashboardSidebarCollapse, UNavigationMenu,
UCard, UButton, UFieldGroup, UBadge, UChip, UAvatar, UAvatarGroup, UAlert, useToast, UModal, UDrawer, UPopover,
UDropdownMenu, UTooltip, UTabs, UTable, UPagination, USelect, UForm, UFormField, UInput, UInputNumber, UTextarea,
URadioGroup, UCheckbox, USwitch, UProgress, USkeleton, UEmpty, UChart, UKbd, UIcon.

## Themes and dark mode

Six accents (Azure, Teal, Forest, Plum, Berry, Slate) × light / dark / system.
`useAccent()` sets `appConfig.ui.colors.primary` at runtime and saves it in `localStorage`; Nuxt UI's color mode handles light/dark.
The palettes are generated muted scales: shade 500 (light-mode accent) keeps ≥ 5:1 contrast on white and shade 400
(dark-mode accent) ≥ 6:1 on the dark surface. Status colors are switched to darker shades in light mode so status text stays readable.

**Add a theme:** add an 11-shade scale to `palettes.css` (`--color-<name>-50 … 950`) and an entry to `ACCENTS` in `composables/useAccent.ts`.

## Responsive behaviour

| Width | Layout |
|---|---|
| < 640px | Bell and theme open as bottom drawers |
| < 768px | Orders become one card per order |
| < 1024px | Sidebar becomes a slide-over (menu button in the navbar) |
| 768px+ | Orders UTable with core columns; date sits under the order number |
| 1280px+ | Table adds date and Ship; dashboard 3-column grid |
| 1536px+ | Table adds items, channel and customer email |

## Loading, empty and error states

- **Loading:** USkeleton composed into stat, chart and list skeletons, plus skeleton rows inside UTable.
- **Empty:** UEmpty for nothing yet, no search matches and empty status tabs; whole empty pages for unbuilt sections.
- **Errors:** inline "couldn't load" state with Try again; full pages at `/error/404|403|500|503`.
- Preview the Orders states at `/#/orders?demo=empty` and `/#/orders?demo=error`.

## Going to production

Replace `useSession` and `ordersApi` with real API calls (Nuxt server routes in `server/api` work well). Then turn
`ssr` back on and remove `hashMode` in `app/router.options.ts` if you deploy to a Node host.
