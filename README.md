# Home Tuition Classes — React + Vite

A responsive single-page website for Kartik Rawat's home-tuition service in Rohta, Agra.

## Included
- React + Vite frontend
- Responsive home page and enquiry form
- WhatsApp enquiry with a pre-filled message
- SEO title, description, keywords and Open Graph tags
- Local business structured data
- Render Static Site configuration (`render.yaml`)

## Run locally
1. Install Node.js (20 LTS recommended).
2. Open this folder in VS Code.
3. Open Terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed in the terminal (normally `http://localhost:5173`).

Create a production build:

```bash
npm run build
npm run preview
```

## Deploy on Render
1. Push this project to a GitHub repository.
2. Sign in to Render and choose **New + → Static Site**.
3. Connect the GitHub repository.
4. Render should detect `render.yaml`. If entering settings manually:
   - Build command: `npm install && npm run build`
   - Publish directory: `dist`
5. Click **Create Static Site** and wait for deployment.

## Important before publishing
- Confirm that Kartik Rawat authorizes publishing the phone number and email address.
- Confirm that `9548331443` is the correct WhatsApp number. If not, change `WHATSAPP_NUMBER` in `src/App.jsx`.
- Confirm the exact localities served and add them in the service-area section.
- Replace the sample initials avatar with a real teacher photo only if the teacher approves.
- Update the canonical/website URL and social preview metadata after deployment.
- The enquiry form opens WhatsApp with the visitor's details; it does not store enquiries in a database or send automatic email.
- Do not add fabricated testimonials, experience, fees or timings.

## Project structure

```text
home-tuition-react/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── render.yaml
├── vite.config.js
└── README.md
```
