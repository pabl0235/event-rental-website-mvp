# Event rental website (MVP demo)

Demo site for an event rental business, built with React and Vite.

## Run locally
    npm install
    npm run dev

## Check before committing
    npm run lint
    npm run build

## Where to edit content
- `src/data/business.js`: name, texts and WhatsApp number
- `src/data/services.js`: services and images
- `src/data/calendarEvents.js`: demo calendar dates

## Simulated in this version
- The quote form validates but does not send or store anything.
- The calendar uses made-up dates and reserves nothing.
- The privacy notice is a draft.

## Deploy
Netlify reads `netlify.toml` and publishes the `dist` folder.
