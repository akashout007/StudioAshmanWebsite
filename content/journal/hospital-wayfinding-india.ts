import { h2, h3, p, ul } from '@/lib/content'
import type { Article } from './types'

export const article: Article = {
  slug: 'hospital-wayfinding-india',
  title: 'Hospital wayfinding in India: bilingual signage, Kayakalp and what patients actually need',
  seoTitle: 'Hospital Wayfinding in India: Bilingual Signage & Kayakalp',
  description:
    'Hospital wayfinding in India: what Kayakalp guidance says about bilingual signage, where patients still get lost, and how to plan sign boards that help.',
  draft: true,
  published: '2026-12-11',
  updated: '2026-12-11',
  author: 'Ashman Studio',
  image: {
    src: '/projects/regency-kanpur-hospital/regency-kanpur-hospital-bilingual-corridor-directional-sign-kanpur.jpg',
    alt: 'Regency Kanpur Hospital wayfinding concept, Kanpur: bilingual Hindi and English corridor directional sign ending with the floor number',
  },
  body: [
    p(
      "Think of the last time you walked into a large hospital with someone you love. You were worried, maybe rushing, and the building gave you a long corridor, three lifts and a board full of department names you had never heard of. Hospital wayfinding in India has to work for exactly that person: anxious, often unfamiliar with the place, sometimes more comfortable in Hindi or a regional language than in English, and in no mood to decode anything.",
    ),
    p(
      "This piece covers what official Kayakalp guidance says about hospital signage, what a published study from an Indian public hospital found about where patients still get lost, and what we think patients actually need from a hospital's sign boards. If you are new to the subject, start with our guide on [what wayfinding is](/journal/what-is-wayfinding).",
    ),

    h2('Why hospitals are so hard to find your way in'),
    p(
      "A hospital is many buildings' worth of services packed into one campus. OPD, IPD, emergency, diagnostics, pharmacy, billing, wards and operation theatres all sit in different places, and many of them grow or move over the years.",
    ),
    p(
      "The guidance on hospital appearance published on Vikaspedia puts it plainly: hospitals are a multi departmental set up with services at different locations, so they need a proper signage system that both helps people find their way and tells them which services the facility provides.",
    ),

    h2('What Kayakalp guidance says about hospital signage'),
    // UNSURE: the one-line description of Kayakalp is general knowledge, not quoted from the Vikaspedia page; check against the NHM Kayakalp guidelines.
    p(
      "Kayakalp is the Government of India's initiative for cleanliness, hygiene and upkeep in public health facilities. Vikaspedia's page on hospital appearance, drawn from the Guidelines for Implementation of the Kayakalp Initiative, sets out what a hospital signage system should include. The points that matter most for wayfinding are these:",
    ),
    ul([
      "**Language.** The signage system should be at least bilingual: English, plus the local language or Hindi.",
      "**Consistency.** Text and pictographs should stay identical from the starting point to the destination, and sign posts should follow a uniform colour scheme.",
      "**Placement.** Sign boards should sit close to a person's natural line of vision, and location signs should be legible from every direction people approach from.",
      "**Arrival.** A large external sign with the facility's name at every main entry and exit point, placed high enough for drivers to see, and lit so it is visible at night.",
      "**Emergency.** The Emergency Department sign board should be illuminated in red and be prominently visible.",
      "**Orientation.** A hospital layout showing the blocks should be displayed at the entrance.",
      "**Directions.** Directional signs on the main approach road and at major intersections and roundabouts leading to the hospital, and a directional or locational sign at every key decision point inside.",
      "**Directories.** Floor directories listing every service on that floor, placed outside lifts or at building entrances.",
    ]),
    p(
      "The same guidance lists some practical don'ts: avoid unclear arrows, avoid listing too many destinations on one sign, and avoid leaving a big gap between the text and its arrow. It also asks for wording that invites rather than orders, giving the example \"Help us in maintaining silence\" instead of \"Keep silence\".",
    ),

    h2('Bilingual is the minimum, not the finish line'),
    p(
      "Bilingual signage is the floor the guidance sets. Many hospitals need more than that, because the people who walk in do not all read the same script.",
    ),
    p(
      "In 2018, The Tribune reported that the Civil Hospital in Bathinda planned to install a hospital map at the entrance and arrow signboards, and, if possible, digital signboards in Hindi, English and Punjabi. One visitor quoted in the report said that without signs it had taken him around half an hour to find the department he was looking for. Another, a migrant labourer, said Hindi signage would be a huge relief for visitors who come from other states.",
    ),
    p(
      "That second comment is the point. A hospital in Punjab serves Punjabi speakers, but also families from other states. Choosing languages is a decision about who you expect through the door, so make it on purpose.",
    ),
    p("A few things to settle early when you sign in two or three languages:"),
    ul([
      "**Which language leads.** Decide the order once and keep it on every sign, so people learn where to look.",
      "**Type that pairs well.** The Latin and Devanagari (or Gurmukhi) typefaces should feel like one family at the same size. In our Regency Kanpur concept we paired Open Sans for English with Mukta for Hindi.",
      "**Medical terms.** Some department names have no everyday translation. The study discussed below handled this by writing the English term phonetically in the regional script.",
    ]),

    h2('What an Indian hospital study found'),
    p(
      "A 2024 paper in the journal Cureus, by authors from AIIMS Bhubaneswar, describes a signage project at a 960-bed tertiary care teaching hospital in eastern India. All signage was trilingual, in Odia, Hindi and English, and the system used colour-coded blocks, pictograms, floor directories and fire and safety signage. The team surveyed 507 patients, attendants and visitors afterwards.",
    ),
    p(
      "Most respondents rated the signage good or excellent. And yet 98% said they still had to reconfirm their destination with staff or other patients, and 91% said they could not reach their destination by following the signs alone. The areas people found hardest were ICUs, operation theatres, laboratories and the emergency department.",
    ),
    p("Three findings from that paper are worth holding on to:"),
    ul([
      "**Colour coding needs explaining.** Colour bands on individual blocks confused patients who had not been told what they meant.",
      "**Crowds hide signs.** Respondents said overcrowding blocked name boards.",
      "**People still matter.** The authors concluded that in large teaching hospitals, human assistance is also necessary for wayfinding, and that braille signage is needed for visually impaired people.",
    ]),
    p(
      "Signs that look good can still leave people asking for directions if the names, sequence and placement are not planned around the routes patients really take.",
    ),

    h2('What patients actually need'),
    h3('From the road to the door'),
    ul([
      "The hospital's name visible from the approach road, day and night.",
      "Emergency easy to spot from a moving vehicle, and easy to reach without going through the main OPD crowd.",
      "Clear gate numbers, a drop-off point, and a separate route to parking.",
      "A map at the entrance that shows blocks the way they look on the ground, not the way they look on an architect's drawing.",
    ]),
    h3('Inside the building'),
    ul([
      "The same name for each department everywhere: on the map, the directory, the corridor sign and the door.",
      "A sign at every point where someone has to choose a direction, and nowhere else.",
      "Floor directories at lifts and stairs, so people check before they go up.",
      "Pictograms for the most visited services, for people who read neither script comfortably.",
      "Colour coding that is explained at the entrance and repeated consistently, or not used at all.",
    ]),
    h3('Over time'),
    ul([
      "Regular checks that signs are clean, lit and not covered by posters. The Kayakalp guidance itself asks hospitals to keep unwanted and outdated posters off walls.",
      "Trained people at the help desk and in busy corridors, because the research shows signs alone are not enough.",
    ]),

    h2('How we approached our Regency Kanpur concept'),
    p(
      "Our [wayfinding concept for Regency Kanpur Hospital](/work/regency-hospital) is a design study, not a built project, but it shows how we think about these questions. The objective we set was to guide people from the city, through the campus and back, for every kind of visitor.",
    ),
    ul([
      "**Seen from the city.** A facade range map shows the visibility radius and view cones around the hospital, alongside facade signs that carry the hospital's name and a red R+ symbol.",
      "**Arrival.** A vehicular directional sign carries the gate number and a 24 x 7 Emergency pylon. A separate bilingual drop-off pylon marks OPD, with a parking panel.",
      "**Four cores, four colour pairs.** OPD, IPD, Emergency and Diagnosis each have their own colour pair, so each part of the hospital is recognisable at a glance.",
      "**Inside.** Hanging signs mark Reception and OPD Register, and corridor directionals are bilingual and end with the floor number.",
    ]),
    p(
      "You can see how this fits into the wider service on our [wayfinding and signage](/services/wayfinding-signage) page, and how we work with healthcare clients on our [hospitals](/sectors/hospitals) page.",
    ),

    h2('Working with your hospital team'),
    // UNSURE: confirm the studio holds conversations with guards, reception and nursing staff as part of its hospital site audits.
    p(
      "The best information about where people get lost rarely comes from drawings. It comes from the guard at the main gate, the reception staff, the nurses on each floor and the people who run the help desk. We start every hospital project with a site audit and conversations with these teams.",
    ),
    p(
      "If your hospital is working towards accreditation, bring your quality team into those conversations early. They will know which displays the hospital is committed to, and it is easier to plan for them in the sign family than to add them later.",
    ),
    p(
      "From there we design the system, prepare drawings and specifications, and supervise fabrication and installation with the fabricators. Our [FAQ](/faq) covers more.",
    ),

    p(
      "If your hospital's signage has grown one board at a time and patients are still asking the guard for directions, we would be glad to help. [Start a project](/contact) with us, or [chat on WhatsApp](https://wa.me/918383027996) if that is easier.",
    ),
  ],
  sources: [
    {
      title: 'Hospital Appearance',
      url: 'https://vikaspedia.in/health/sanitation-and-hygiene/swachhta_abhiyaan_guidelines/hospital-facility-appearance',
      publisher: 'Vikaspedia (Government of India)',
    },
    {
      title: 'Implementation of Wayfinding Signage in Public Hospitals and Its Evaluation Towards Quality Improvement',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11345034/',
      publisher: 'Cureus (via PubMed Central)',
    },
    {
      title: "Civil Hospital to install signage boards for patients' convenience",
      url: 'https://www.tribuneindia.com/news/archive/bathinda/civil-hospital-to-install-signage-boards-for-patients%E2%80%99-convenience-611602',
      publisher: 'The Tribune',
    },
  ],
  services: ['wayfinding-signage', 'spatial-branding'],
  sectors: ['hospitals'],
  projects: ['regency-hospital'],
}
