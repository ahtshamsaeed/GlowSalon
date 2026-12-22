# GlowSalon — Premium Salon Website with AI Concierge

**Live demo:** https://glow-salon-premium.vercel.app

GlowSalon is a client-ready demo website for a premium salon: a luxury black-and-gold design, service showcase, appointment booking flow, and an AI salon concierge (**Scarlett**) that answers visitor questions and captures booking leads.

## Features

- **Premium responsive design** — black-and-gold visual system, salon photography, mobile navigation, works on phone and laptop.
- **AI salon concierge** — in-page chat that helps visitors pick services and start a booking.
- **Appointment booking flow** — service cards pre-select the booking form; submissions are stored as leads via the server API.
- **WhatsApp / email handoff** — after submitting, visitors can continue the booking over WhatsApp or email.
- **Lead capture API** — lightweight Node server with `/api/leads`, `/api/chat`, and `/api/health` endpoints.

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript (responsive, mobile-first)
- **Backend:** Node.js (no framework) — static hosting + lead/chat APIs
- **Deployment:** Vercel

## Run Locally

Requires Node.js 18 or newer.

```bash
npm start          # or: node server.js
# open http://localhost:3000
```

## Screenshots

See the live site: https://glow-salon-premium.vercel.app

## Notes

This is a working demo built to show a salon client exactly how their site and booking flow would work. For a production launch, lead storage moves to a database and contact details are replaced with the client's own.

## Author

**Ahtesham Saeed** — website development + AI chat/lead-capture for small businesses
ateshamsaeed@gmail.com · [LinkedIn](https://www.linkedin.com/in/ahtesham-saeed-b60240405) · [GitHub](https://github.com/ahtshamsaeed)

> Note: contact number in code is a placeholder (`YOUR_WHATSAPP_NUMBER`) — replace with the business number before production use. Contact: ateshamsaeed@gmail.com
