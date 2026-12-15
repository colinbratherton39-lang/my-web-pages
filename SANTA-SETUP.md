# Santa's Naughty or Nice Christmas list — setup
Page: [santa-naughty-or-nice.html](santa-naughty-or-nice.html)

**STATUS: Preview-only until configured.** GitHub Pages hosts static files but does NOT provide a shared database. Its local-only ticks are not visible to the group administrator or other members.

1. Enable GitHub Pages for this repository (Settings > Pages > Deploy from a branch > main / root).
2. Upload `Blank Festive Christmas Parchment.webp` to the repository root. The page looks for this exact filename; until uploaded, a plain parchment-colored background is shown.
3. Create a Firebase project (Firebase Console). Add a web app and copy its public `firebaseConfig` object.
4. Enable **Authentication > Sign-in method > Anonymous**.
5. Create a **Cloud Firestore** database. Use the rules from `santa-firestore.rules` (publish in Firebase Console > Firestore Database > Rules).
6. Edit `santa-naughty-or-nice.html` and replace `const FIREBASE_CONFIG = null;` with `const FIREBASE_CONFIG = { apiKey: "...", authDomain: "...", projectId: "...", appId: "..." };` using the values Firebase provides. Do not put any Firebase service-account secret in GitHub.
7. Open the GitHub Pages address, ensure the banner says **Shared online list**, and test on two devices.

**Security limitations:** This site does not verify Facebook membership or identity; anyone with the link can select any name. Anonymous Firebase Auth only tracks a browser account and is not Facebook authentication. The one-time lock is enforced for ordinary website users by Firestore rules, but Firebase project administrators can still modify data in the Firebase console. Prefer manually reviewing confirmations before removal. The 21 December 2026 deadline is displayed but not server-enforced; if needed, publish a stricter timed rule.

**Photo privacy:** Full names on a public GitHub Pages site can be seen by anyone with the URL, not only Facebook group members.