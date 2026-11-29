CRUSTIO one-page website (static, no build step)

UPLOAD: put everything in this folder directly inside public_html (or your GitHub Pages repo root) so index.html is at the top.
Open https://crustio.co to check.

EDIT
- Prices, flavours, deals, branches, social links: top of js/app.js
- Opening hours: search HRS in js/app.js (currently "To be confirmed")
- Per-item photos: search IMG in js/app.js, e.g. IMG["Zinger Burger"]="images/zinger.jpg"
- Hero slides: search SL in js/app.js
- Orders go to the selected branch's WhatsApp number (BRANCHES, field wa)
