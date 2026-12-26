# RK Paradise & RK Family Restaurant — Machilipatnam

Interactive dual-venue concept website for **RK Group of Hotels** in Machilipatnam, Andhra Pradesh:

- **RK Paradise** — Restaurant & AC Residency (Opp. Bus Stand)
- **RK Family Restaurant** — Opp. LIC, Kennedy Road

## Project Structure

```text
rk-paradise/
├── index.html      # Main landing page, venue cards, AC rooms, gallery & 3D Menu Book modal
├── styles.css      # Royal emerald & antique gold theme + realistic 3D flipbook styling
├── script.js       # Ambient hero WebGL, 3D Menu Book interactions & dual-venue booking logic
├── menu-data.js    # Menu dataset (9 sections, 110 items — swap placeholders with official menu)
└── assets/         # Logo & preview dining/dish photography
```

## Run Locally

```bash
python3 -m http.server 8096 --directory /Users/harihar/rk-paradise
```

Then open **http://localhost:8096** in your browser.

## Menu Data Status

A few popular items in `menu-data.js` reflect public online listings (Magicpin / Swiggy), while the remaining items and `₹` prices are illustrative placeholders ready to be replaced with the official printed menu card.

## Next Steps (Deploy to GitHub & Vercel)

1. Create a new GitHub repository (e.g., `rk-paradise`).
2. Link and push this folder:
   ```bash
   cd /Users/harihar/rk-paradise
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In **Vercel**, choose **Add New Project → Import `<repo-name>`**, keep Framework Preset as **Other** (static site, root `./`), and click **Deploy**.
