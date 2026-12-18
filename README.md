# Travel Club: Aliyun ESA demo

A small static website for demonstrating deployment on Aliyun (Alibaba Cloud) ESA, Edge Security Acceleration.

The use case is a travel club that publishes city guides for its members. The first guide, and the only one so far, is Hangzhou, China.

## What's on the site

- Eight places to visit, with filters and a card to show taxi drivers
- A three-day plan
- Local food, seasons and practical tips
- Useful Chinese phrases with audio, on devices that have a Chinese voice

## Run it locally

You need Python 3. From the project folder, run:

```bash
python3 -m http.server 8642 --bind 127.0.0.1
```

Then open http://localhost:8642.

## Deploy to Aliyun ESA

Connect this GitHub repository to a project named `travelclub` in ESA Functions and Pages, using the `main` branch.

The site is plain HTML, CSS and JavaScript, so there is nothing to install or build. `esa.jsonc` tells ESA to skip both steps and serve the files from the project root. Its settings override the ones in the ESA console.

## Project files

| Path | Contents |
| --- | --- |
| `index.html` | The page |
| `css/style.css` | Styles, with the theme colors at the top |
| `js/main.js` | Filters, day tabs, seasons, taxi card and audio |
| `images/` | Photos and site icons |
| `esa.jsonc` | Aliyun ESA deployment settings |

Created by Tony Su, 2026.
