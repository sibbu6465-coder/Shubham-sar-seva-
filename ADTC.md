# Shubham Accredited Driver Training Centre, Barhuli

Operated by Shubham Sarv Seva. A bilingual driving course catalogue, enquiry service and admissions website for Barhuli, Uttar Pradesh. The interface uses React, Tailwind CSS, Framer Motion, Lucide and Three.js.

## Run the included build

The ZIP includes a ready-to-serve build in `dist`. From the extracted project directory, use Node 22.13 or newer.

```sh
node server/start.js
```

Open [the local website](http://127.0.0.1:4173). This build uses a CDN for React, Framer Motion, Three.js and web fonts. The separate ADTC-Barhuli.html file is a portable preview. Open it in a browser with internet access. The preview prepares downloadable drafts and does not send them to the centre.

## Work on the React source

With pnpm installed, run the following commands from the project root.

```sh
pnpm install
pnpm dev
```

Build the bundled production version and start the server with the following commands.

```sh
pnpm build
pnpm start
```

Run `node --test` to check the catalogue, quiz translations, validation and SQLite request handler. The production build uses relative asset paths. The custom Node server serves from the domain root. Static hosting alone requires a separate form endpoint.

## Centre information to confirm

Edit `src/config.js` and rebuild after each change.

- Add the phone and WhatsApp numbers with country code and both translations of opening hours. Empty numbers open the enquiry form with an availability notice.
- Replace the Barhuli area map query with the confirmed street address or coordinates. The area map is loaded only after a visitor chooses to display it.
- The gallery contains 14 photographs from the Barhuli centre. Keep faces, GPS stamps and embedded metadata out of new photos. The hero and course images remain illustrative.
- The campus photographs show driving tracks and simulators. Add only confirmed keys to `approvedFeatures`. Supported keys are `instructors`, `vehicles`, `tracks`, `classrooms`, `simulators` and `safety`.
- Keep the centre name and operator in sync with the title and structured data in `index.html`. Check the fees, training requirements and translated course titles in `src/model.js`. Keep the static fallback text in `index.html` in sync. Batch choices express preferences. They do not guarantee an appointment.
- Speech requires an available English or Hindi system voice. The 3D viewer uses WebGL and shows an example image when unsupported. The quiz follows [Delhi Traffic Police safety guidance](https://www.traffic.delhipolice.gov.in/en/general-safety-guidelines).

## Requests and privacy

The included server and Vite plugins accept JSON at `POST /api/requests`. Successful writes return HTTP 201 with `{"accepted":true}`. Repeated request IDs are ignored. An admission request stores the selected course, batch preference, name, phone, language and timestamp. Enquiries store a question in place of the batch. Success means that the server recorded the request. No SMS, email or WhatsApp notification goes out automatically.

The default inbox is `data/requests.sqlite`. Access it locally with a SQLite client. The `requests` table has no public read route. Course codes map to `src/model.js`. Batch preferences are 0 for morning, 1 for afternoon, 2 for evening and 3 for flexible. Store the database on a persistent private volume outside any public web directory. Set `ADTC_DATA_DIR` to change its location. Never commit or publish the database.

For static hosting, set `submissionUrl` to a trusted HTTPS endpoint that accepts the same payload and returns the same acknowledgement. A static host without a handler cannot record applications. Failed deliveries offer a copy for the visitor. Check submissions in a staging inbox before going live.

Before public launch, arrange HTTPS, request throttling, staff access, backups, a retention schedule and an appropriate notice for personal information. The default server listens on 127.0.0.1 and port 4173. Configure `HOST` and `PORT` for your hosting environment.
