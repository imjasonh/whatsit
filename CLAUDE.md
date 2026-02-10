This is a Chrome extension (Manifest V3, plain JS, no build step).

- All detection logic is in `content.js` as an array of check objects inside an IIFE
- `popup.js` injects `content.js` via `chrome.scripting.executeScript`
- The IIFE wrapper is required so the script can be re-injected without `const` redeclaration errors
- `urlHost()` is defined inside the IIFE, before the checks array, so checks can reference it
- Check `detect()` returns should be useful details (hostname, DOM evidence), not the technology name
- Validate syntax with `node -c content.js` after edits
