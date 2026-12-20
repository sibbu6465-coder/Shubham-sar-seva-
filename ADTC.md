# Shubham Accredited Driver Training Centre, Barhuli

Operated by Shubham Sarva Seva. A bilingual driving course catalogue, enquiry service and admissions website for Barhuli, Uttar Pradesh. The interface uses React, Tailwind CSS, Framer Motion, Lucide and Three.js.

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

## Centre information

Edit `src/config.js` and rebuild after each change.

- The first of the three Indian mobile numbers is used for the floating call and WhatsApp links. Each number has its own call and chat link in Contact. Confirm opening hours in both languages before filling them in.
- [The centre’s page](https://shubhamadtc.netlify.app/#leadership) supplies the two leadership photographs, Hindi names, roles, operator spelling and contact details. The public portraits are separate from the campus gallery. Their image metadata has been removed.
- [The map pin](https://maps.google.com/?q=25.264868,83.173302) comes from the centre. The embedded map loads when a visitor selects Show map. Directions use the same pin.
- The gallery contains 14 photographs from the Barhuli centre. Keep faces, GPS stamps and embedded metadata out of new photos. The hero and course images are illustrative.
- The centre also lists classroom learning and road safety education. Add only confirmed keys to `approvedFeatures`. Supported keys are `instructors`, `vehicles`, `tracks`, `classrooms`, `simulators` and `safety`.
- Keep the centre name and operator in sync with the title and structured data in `index.html`. Check the fees, training requirements and translated course titles in `src/model.js`. Keep the static fallback text in `index.html` in sync. Batch choices express preferences. They do not guarantee an appointment.
- Speech requires an available English or Hindi system voice. The 3D viewer uses WebGL and shows an example image when unsupported. The quiz follows [Delhi Traffic Police safety guidance](https://www.traffic.delhipolice.gov.in/en/general-safety-guidelines).

## Using the website

The default view contains only the seven Barhuli courses. Explore More expands the list. Select Design preview in the footer to see sample US courses, promotional language, a guarantee and a demonstration countdown. Return to Barhuli restores the local catalogue.

Login lets a visitor save a course list with a private study code. Keep the code private. Anyone with it can see and change that list. The server stores a digest of the code with course IDs in data/study.sqlite. Opening the HTML preview directly keeps course lists in that browser. Guest bookmarks are also local.

## Requests and privacy

The included server and Vite plugins accept JSON at `POST /api/requests`. Successful writes return HTTP 201 with `{"accepted":true}`. Repeated request IDs are ignored. An admission request stores the selected course, batch preference, name, phone, language and timestamp. Enquiries store a question in place of the batch. Success means that the server recorded the request. No SMS, email or WhatsApp notification goes out automatically.

The default inbox is `data/requests.sqlite`. Access it locally with a SQLite client. The `requests` table has no public read route. Course codes map to `src/model.js`. Batch preferences are 0 for morning, 1 for afternoon, 2 for evening and 3 for flexible. Store the database on a persistent private volume outside any public web directory. Set `ADTC_DATA_DIR` to change its location. Never commit or publish the database.

For static hosting, set `submissionUrl` to a trusted HTTPS endpoint that accepts the same payload and returns the same acknowledgement. A static host without a handler cannot record applications. Failed deliveries offer a copy for the visitor. Check submissions in a staging inbox before going live.

Before public launch, arrange HTTPS, request throttling, staff access, backups, a retention schedule and an appropriate notice for personal information. The default server listens on 127.0.0.1 and port 4173. Configure `HOST` and `PORT` for your hosting environment.

## Image sources

The campus photographs are supplied by the centre. The leadership portraits come from its [Leadership section](https://shubhamadtc.netlify.app/#leadership). The manufacturer interior images come from the [Maruti Suzuki Dzire](https://www.marutisuzuki.com/arena/dzire#car-detail-interior) and [Maruti Suzuki WagonR](https://www.marutisuzuki.com/arena/wagon-r#car-detail-interior) pages. Check reuse rights before deploying third-party photography. The illustrations below were generated for the design. They do not document the centre’s actual vehicle fleet.

<details>
<summary>Image generation prompts</summary>

### Dzire and WagonR course cards

> Single square high-end Indian automotive advertising diptych in two horizontal panels, top and bottom, stacked vertically edge to edge without a gap, each photo exactly twice as wide as high. Two realistic, refined shots of original Indian-market cars in factory stock specification. No other vehicles, no people, no lettering, no watermarks. TOP PHOTO: modern white Maruti Suzuki Dzire compact four door sedan, new India 2024 model with horizontal black grille, sleek flat headlamps and small chrome Suzuki S badge, front three-quarter view angled towards the left in a beautiful warm concrete courtyard with architectural shade, faint tree shadows in the morning sunlight. BOTTOM PHOTO: A factory silver Indian Maruti Suzuki WagonR tall boy hatchback, third-generation 2023 INDIA model, tall box-shaped cabin and vertical tail lights on the edges, angled rear three quarter view, facing away to the right on a quiet modern Indian road framed by a neutral stucco wall and dark olive greenery. Both cars fully visible and centered, including wheels, occupying the middle 71 percent of each frame's width, space on both sides, no cropped parts, blank white plates. Restrained olive and cream palette, stunning tactile magazine photography. Do not turn them into European cars, SUVs, or sports cars.

### Truck and e-rickshaw course cards

> One square Indian transport photography contact sheet with exactly two edge-to-edge separate horizontal 2:1 landscape photographs, one above the other, dividing precisely halfway, zero borders or gaps. TOP HALF: a modern Indian commercial heavy duty rigid cargo TRUCK with a clean white Tata Signa style cab and an ochre mustard yellow open top steel cargo body behind, multi-axle, definitely a large Indian goods truck as found in Uttar Pradesh. Whole truck in three-quarter front view facing slightly left, professional warm automotive photography, parked in an empty wide concrete yard, softly lit neutral industrial wall and olive trees. BOTTOM HALF: a single realistic passenger Indian electric e-rickshaw, three wheels, forest green and yellow metal panel body, open sides, bench seats and canopy, parked on a wide asphalt forecourt in front of a cream concrete wall and soft green trees. Both subjects must be seen fully including their wheels, centered with space on both sides, filling the middle 66 percent of each photo width, no cropping. Beautiful shadows and realistic reflections, bright daylight and warm natural palette. No people, no typography, no written text, no identifiable plates or individuals.

### Dzire hero illustration

> A single exquisite vertical 4:5 editorial car interior photograph of a real Indian-market right hand drive 2024 Maruti Suzuki Dzire ZXI+ interior, preserving standard ORIGINAL FACTORY STOCK details. Close from the open left passenger side looking diagonally across to the right driver seat. Authentic black three-spoke Suzuki wheel on right with small chrome S badge, two circular analogue instrument dials in a shared binnacle behind it, factory freestanding 9-inch rectangular infotainment touchscreen above the center vents, horizontal wood grain dash trim, cream and charcoal dual-tone plastic dashboard with silver accents, physical climate controls, black manual gear lever and beige stitched fabric seats. Wheel in the upper right third, gearshift lower middle, rich authentic beige upholstery texture. No modifications, no olive upholstery, no futuristic styling. Soft early morning sunlight filters through green trees outside the glass and catches the instrument panels and seat. Warm cream and subtle olive reflections, deep charcoal shadows at lower left suitable for overlay, premium car magazine art direction. Full bleed photograph only, no people or hands, no text overlays or watermarks, no borders.

### WagonR cabin illustration

> Realistic high-end automotive editorial photograph. Wide horizontal 3:2 composition, inside a real factory-stock 2023 Indian market Maruti Suzuki WagonR ZXi tall hatchback with ORIGINAL standard right-hand-drive Indian interior, viewed straight forward at the dashboard from between the front seats in the back seat. Realistic high ceiling and upright flat windshield, unmistakable Wagon R. Factory Suzuki three spoke steering wheel with chrome S badge on the RIGHT, compact single large round speedometer binnacle behind it, small 7-inch factory rectangular touchscreen with silver trapezoid surround in center dashboard below the two center air vents, three rotary climate control knobs, manual gearshift, dark charcoal upper dashboard and beige lower dash, grey and beige fabric seats. No luxury makeover, factory original, understated and accurate. Soft late afternoon sun, bokeh of olive trees outside, warm architectural sunlight. No people, no typography or watermarks, no other cars.

### Safety articles

> Square premium editorial photography diptych. EXACTLY TWO equal horizontal panoramic 2:1 photos stacked from top to bottom at the halfway point with no gaps. TOP HALF, an atmospheric luxury automotive lifestyle photo from inside a stationary olive green car looking toward its wet dark side mirror close-up with the mirror reflecting a quiet curving pale rural road lined with verdant trees during light rain, raindrops on mirror and window, soft warm afternoon light. BOTTOM HALF a separate warm photograph of a close-up of an adult's hand in a cream knit sweater reaching to click a black seat belt's metal tongue into a red seatbelt buckle, inside a modern luxury vehicle with tan seats, close tactile detail, warm sunlight. Fully clothed. No faces, no logos, no typography, no graphic overlay. Both pictures natural and completely photorealistic high-end car brand campaigns. No dividers or margins.

### Footer road

> Single extremely wide landscape cinematic aerial photograph looking straight down over a narrow two-lane winding dark asphalt road, elegant sweeping S curve flowing left to right through dense lush dark emerald forest, canopy of green trees filling the whole image edge to edge, beautiful deep shadow detail, sunlit olive tree tops, tiny white road markings, one very small silver vehicle on the road for scale. The entire S bend runs horizontally across the center third of the photograph to allow for a super wide panoramic crop. Precise realistic drone photography of a remote forest in India, rich dark green color grade, moody yet believable. No people visible, no logos, no text, no overlays, no frame, purely a photograph.

</details>
