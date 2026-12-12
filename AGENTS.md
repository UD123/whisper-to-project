<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the customer Profile screen at `/account` with personal information and licenses; preserve existing checkout and sign-in destinations.
- Store personal profile fields in owner-scoped `public.profiles`, accessed through authenticated server functions; keep profile data separate from roles and order history.
- Site languages are listed once in `src/i18n/lang.ts`; every translated text is a `Record<Lang, …>` (dictionaries, pricing, customer, gallery, manual files), never a two-way `lang === …` branch — a new language must fail the typecheck until all text exists.
- Sign-in, Profile, license and purchase messages live in `src/i18n/customer.ts`; the Usage Agreement body stays English in every language (owner decision), only its page labels are translated.
- Each manual language is a standalone `public/user-guide/index.<lang>.html` sharing `public/user-guide/img/`; software interface labels inside it stay in English to match the screenshots.
- The educational pricing card uses a direct `/download` Link without a checkout price ID; keep its legacy `demo` ID stable to avoid changing historical order mappings.
- The support pricing card also links directly to `/download` with no checkout price ID, per the literal-copy requirement; do not modify historical Paddle prices for this display-only offer.
- Use `perpetual-standard` for the middle display-only Perpetual card, preserving the support card's legacy `perpetual` ID and historical Objects order mappings.
- Keep unavailable pricing benefits in each translated tier's `excludedFeatures`; render them struck through with a red X instead of a checkmark so they are not presented as included.
- Keep translated pricing license notices in `licenseNotice` and render their text with the destructive color token, so warnings remain distinct from included and excluded benefits.
- Render the Linux platform button's Evaluation destination with a TanStack Link and hash, preserving in-app navigation while external downloads remain anchors.

- Sign-in emails are sent by Lovable's managed email from `src/routes/lovable/email/auth/webhook.ts` with templates in `src/lib/email-templates/`; keep `/lovable/*` out of every middleware and redirect, and keep the `entities` alias in `vite.config.ts` — both are required for those emails to send.

- Keep the transparent browser-tab brain mark light in dark mode and dark in light mode using SVG color-scheme styles, so it stays legible without changing the site logo.
