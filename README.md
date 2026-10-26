# EchoBeats

EchoBeats is a browser-based music player built with HTML, CSS, and vanilla JavaScript. It discovers song collections from the `songs/` directory and provides a library, collection cards, and playback controls.

## Features

- Browse collections using their titles and descriptions from each folder's `info.json`.
- Play tracks from the library or by selecting a collection.
- Use play/pause, previous/next, seek, volume, and mute controls.
- Responsive layout with a collapsible library on smaller screens.

## Project Structure

```text
.
├── index.html
├── script.js
├── style.css
├── utility.css
├── img/               # Player and interface icons
└── songs/             # Audio collections, metadata, and cover art
    ├── cs/
    ├── lite/
    ├── lovely/
    ├── ncs/
    ├── party/
    ├── rainy/
    ├── Relaxing/
    ├── romentic/
    └── vcs/
```

Each collection folder should contain an `info.json`, a `cover.jpg`, and its `.mp3` files. The metadata file supplies the collection title and description, for example:

```json
{
  "title": "Collection title",
  "description": "A short collection description"
}
```

## Run Locally

The app fetches collection and track listings from `http://127.0.0.1:3000`, so opening `index.html` directly with `file://` will not work. Start an HTTP server from the project root on port `3000`. For example, with Python installed:

```bash
py -m http.server 3000
```

Then open <http://127.0.0.1:3000> in your browser.

**Server compatibility:** `script.js` currently extracts track names by looking for Windows-encoded path separators (`%5C`) in directory-listing links. Some HTTP servers, including standard static file servers, use `/` separators instead; with those servers, collection or track discovery may need a small URL-parsing adjustment in `script.js`.

## Controls

- Select a collection card to load and play its first track.
- Select a track in the library to play it.
- Use the player controls to pause or resume, skip tracks, seek through the current track, and adjust or mute the volume.
- On smaller screens, use the menu icon to open the library and the close icon to dismiss it.
