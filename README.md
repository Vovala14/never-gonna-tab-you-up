# Never Gonna Tab You Up 🎲😈

A fun Chrome extension that gives you a 1 in 5 chance of being rickrolled at MAX VOLUME every time you open a new tab!

## Features

- 🎲 **1 in 5 chance** (20%) of getting rickrolled
- 🔊 **Automatic max volume** - cranked to 100!
- 😈 **Troll faces everywhere** - floating around your new tab
- 🎵 **Auto-playing video** - no escape!
- 🎨 **Beautiful gradient design** when you're safe

## Installation Instructions

1. **Download the extension files**
   - Download all the files in this folder

2. **Open Chrome Extensions**
   - Open Chrome browser
   - Navigate to `chrome://extensions/`
   - Or click the three dots menu → Extensions → Manage Extensions

3. **Enable Developer Mode**
   - Toggle "Developer mode" in the top-right corner

4. **Load the Extension**
   - Click "Load unpacked"
   - Select the folder containing these extension files
   - The extension should now appear in your extensions list

5. **Test it out!**
   - Open a new tab and see if you get lucky (or unlucky?)
   - Remember: it's a 1 in 5 chance (20%)
   - **IMPORTANT:** If updating from a previous version, click the reload icon on the extension card in chrome://extensions/

## Important Notes

- If you see purple/blue screens or the rickroll isn't working, **reload the extension** by clicking the reload button in chrome://extensions/
- Make sure to use the latest version (1.3 or higher)
- The warning message shows on your first tab and then every 5 tabs to remind you of the danger! 😈

## Files Included

- `manifest.json` - Extension configuration
- `newtab.html` - The warning page (kept for structure, rarely shown)
- `blank.html` - Clean purple gradient background for most tabs
- `rickroll.html` - Redirects to YouTube when you get rickrolled
- `newtab.js` - The roulette logic
- `icon.png` - Extension icon
- `README.md` - This file

## How It Works

Every time you open a new tab:
- A random number between 1 and 5 is generated immediately
- **If the number is 1 (20% chance)**: You get redirected to YouTube rickroll!
- **If it's your first tab or every 5th tab**: You see the warning page with floating troll faces 😈
- **Otherwise**: You see a clean white tab (like a normal new tab)
- Fast and seamless - keeps you on your toes!

## Customization

Want to change the odds? Edit `newtab.js`:
- Change `Math.random() * 5` to a different number
- Example: `Math.random() * 10` for 1 in 10 chance (10%)
- Example: `Math.random() * 2` for 1 in 2 chance (50%) - EXTREME MODE!

## Disclaimer

This is a fun prank extension. Use responsibly! 😄
⚠️ **WARNING:** This extension will play audio at maximum volume. Use with caution!
