# Japanese version of the RobotAI site

## Goal
Add **日本語** alongside EN and 中文, keeping the same design, navigation, media, downloads, prices, and customer flows. Translate from the latest English content, including the updated Pricing heading, object-model creation description, and perpetual-license privacy description. This is a plan only; no site changes or deployment yet.

## Scope
1. **Language selection**
   - Add Japanese selection on desktop and mobile, remember the choice between pages and visits, recognize Japanese browser preferences when no choice is saved, and set the document language to `ja`.
   - Preserve English and Chinese behavior and all existing URLs. Do not restore the old Docs tab.
2. **Public pages**
   - Translate all Product sections, navigation, footer, evaluation form, gallery labels, Downloads, Pricing, and FAQs into professional Japanese suited to industrial engineers.
   - Keep RobotAI, Pose6D, brand names, technical identifiers, filenames, download destinations, and contact addresses unchanged.
   - Keep the free Demo registration requirement and existing USD prices unchanged; do not introduce yen pricing or currency conversion.
3. **Manual**
   - Add a Japanese manual using the current English manual as the source, with the same layout and shared images as the Chinese version.
   - Translate headings, prose, search feedback, image descriptions, and accessibility labels. Preserve section IDs, code samples, commands, protocols, units, and actual software interface labels; explain English interface labels in Japanese where useful.
   - Maintain all 45 headings and 22 image elements found in both current manuals. Screenshots and videos remain the original media, not Japanese software screenshots.
   - Leave the legacy `/guide` outside navigation; provide Japanese content there too so direct visits do not silently fall back to English.
4. **Customer pages and messages**
   - Translate sign-in, registration, forgotten-password and reset-password screens, Profile fields, save/sign-out messages, license names/statuses, empty/error states, purchase notices, and the confirmation page.
   - Preserve `/account`, existing sign-in and checkout destinations, ownership protections, payment behavior, and license rules. Localize display dates and amounts without changing stored values.
   - Give sign-in/reset screens access to the same language preference and selector.
5. **Agreement and external services**
   - By default, translate the Usage Agreement page labels but keep its English legal text. If a Japanese legal translation is requested, prepare it for review and do not publish it without approval.
   - Check Paddle's supported checkout locales before setting a Japanese checkout locale. Do not promise Japanese hosted checkout or Japanese email delivery until confirmed and tested.
   - Keep external download pages, third-party destinations, and service-generated emails outside the guaranteed translation scope; report any remaining English explicitly.
6. **Presentation and verification**
   - Preserve the site's typography and visual style, adding a Japanese-capable font fallback where needed. Check Japanese wrapping, buttons, navigation, tables, and the manual on desktop and mobile.
   - Update app-specific page metadata to mention Japanese availability where appropriate; retain unique titles/descriptions and sharing tags.

## Issues found in the current site
- Language handling is limited to `en` and `zh`; several pages use two-way Chinese/English branches. Simply adding a selector would leave Japanese visitors seeing English or missing gallery text.
- The Chinese version is not a complete customer-flow translation: sign-in and password-reset screens, license-list messages/statuses, some Pricing notices, the payment-test banner, and parts of the purchase confirmation remain English.
- The Usage Agreement body is English-only. Its Japanese legal wording needs a separate review decision.
- English and Chinese manuals have matching heading IDs and image counts, but screenshots show the original software interface; Japanese translation does not change the desktop software itself.
- Inter and JetBrains Mono do not provide a full Japanese glyph set; intentional Japanese fallback fonts and layout checks are necessary.
- The language preference is currently browser-local and applied after the initial English render. This can briefly show English, and shared URLs do not select Japanese for another visitor. This plan follows the existing Chinese approach; separately indexed `/ja` URLs and a server-rendered multilingual SEO strategy are outside scope.
- Paddle checkout currently receives no explicit locale. Japanese checkout and email support are unverified; translation does not alter payment processing or resolve existing payment-delivery issues.
- Footer Terms of Use and Privacy Policy links currently point to `#`. Translation will not create missing legal policies.

## Technical approach
- Extend the typed language dictionaries and gallery locale records with `ja`; replace binary language branches with complete locale mappings.
- Move customer-facing messages into browser-safe translation dictionaries, keeping server functions and database rules unchanged.
- Add `public/user-guide/index.ja.html` and select it through a locale-to-manual mapping at `/manual`, sharing the existing image directory.
- Keep the TanStack route structure and use existing design-system controls. Record any structural localization decisions in `AGENTS.md` during implementation.
- Add focused tests for Japanese preference selection/persistence and preservation of pricing values and Demo rules; do not add tests that merely assert translated copy or styling.

## Acceptance checks
- Switch EN → 中文 → 日本語 on Product, Pricing, Download, Manual, and Profile; navigate and reload to confirm the chosen language remains selected.
- Verify Japanese browser auto-selection and correct document language, with no missing translation records or runtime errors.
- Check Japanese manual search, section navigation, image loading, and enlargement; compare section coverage against English.
- Use a test account to check Japanese sign-in, Profile save/reload, license states, and free Demo claim without charging a card.
- Open a paid test checkout to verify the supported locale and unchanged USD price. Complete a sandbox purchase only if the required checkout and order-confirmation setup is available; otherwise report what remains unverified.
- Check 390px mobile and desktop layouts and confirm English/Chinese remain functional.
- Report any remaining English content and external-service limitations before requesting publication.

## Decision needed
The agreement question is open: keep the existing English agreement, or prepare a Japanese translation for review. The rest of the implementation can proceed independently after plan approval.
