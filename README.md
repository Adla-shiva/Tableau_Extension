# Tableau Sheet Filter Extension

A simple Tableau Dashboard Extension that lets you pick a worksheet, choose a field, and apply a filter value (string/date/number) directly from the extension UI.

## 🧩 What this does
- Lists worksheets in the current dashboard
- Lists fields (columns) from the selected worksheet
- Shows a field-appropriate filter UI based on the selected field type:
  - **String** → text input
  - **Date** → start/end date pickers
  - **Number (int/float)** → min/max inputs
- Applies a *REPLACE* filter to the worksheet using the Tableau Extensions API

## 📁 Project files
- `extension.trex` — Tableau Extension Manifest (contains the URL the extension loads)
- `index.html` — Extension UI (loads the Tableau Extensions API and `script.js`)
- `script.js` — Main extension logic (worksheet/field selection + filter application)
- `style.css` — (currently empty; optional stylesheet)

## 🚀 Quick start (local development)
1. **Start a local web server from the project directory**

```bash
python -m http.server 8000
# or use Node.js http-server:
npx http-server -p 8000
```

2. **Open Tableau Desktop**
3. Create or open a dashboard
4. Drag an **Extension** object onto the dashboard
5. Choose **From URL** (or **Open from URL**) and enter:

```
http://localhost:8000/index.html
```

6. Authorize the extension when prompted (Tableau will warn you about running an unsigned extension).

## 🛠️ How to use it
1. Select a **worksheet** from the dropdown.
2. Select a **field** from that worksheet.
3. Enter a value(s) in the filter UI shown below.
4. Click **Apply Filter** to apply a REPLACE filter to the worksheet.

## ✅ Customizing
- Update `extension.trex` to change metadata (name, description, author) or to point to a different `source-location` URL.
- Edit `script.js` to customize filter behavior (e.g., support multi-value filters or different filter update types).
- Add styles in `style.css` and/or remove the inline `<style>` block in `index.html`.

## 🧪 Troubleshooting
- If Tableau cannot load the extension:
  - Ensure the local server is running and reachable at `http://localhost:8000`
  - Make sure you’re using `http://` (not `file://`)
- If no worksheets appear, confirm you’re on a dashboard with at least one worksheet.
- If filtering fails, check Tableau’s JavaScript console (F12) for errors.

---

*This is a minimal example meant for local development and learning. For production use, sign the extension and host it over HTTPS.*
# Tableau_Extension
