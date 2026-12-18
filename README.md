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

The site is plain HTML, CSS and JavaScript, so there is nothing to install or build. When you set up the deployment in ESA:

- **Branch:** `main`
- **Build command:** none
- **Output folder:** the project root, which contains `index.html`

## Project files

| Path | Contents |
| --- | --- |
| `index.html` | The page |
| `css/style.css` | Styles, with the theme colors at the top |
| `js/main.js` | Filters, day tabs, seasons, taxi card and audio |
| `images/` | Photos and site icons |
| `CREDITS.md` | Photo sources and licenses |

Created by Tony Su, 2026.
