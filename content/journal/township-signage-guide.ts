import { h2, h3, p, ul } from '@/lib/content'
import type { Article } from './types'

export const article: Article = {
  slug: 'township-signage-guide',
  title: 'Township signage guide: gates, tower numbering, parking and night visibility',
  seoTitle: 'Township Signage Guide: Gates, Towers, Parking, Night',
  description:
    'A township signage guide for Delhi NCR societies: planning gates, tower names and numbers, parking signs and night visibility so visitors find the way.',
  draft: true,
  published: '2026-12-11',
  updated: '2026-12-11',
  author: 'Ashman Studio',
  image: {
    src: '/projects/kaamya-greens/kaamya-greens-lit-tower-pylon-day-night-greater-noida.jpg',
    alt: 'Kaamya Greens, Greater Noida: tower pylon with a matt grey body, brass panel and lit text, shown by day and by night',
  },
  body: [
    p(
      "Think of the last time you visited a friend in a big residential society. The guard at the gate asked which flat, pointed vaguely towards \"Tower C\", and you drove past three identical towers before giving up and calling. Good township signage is what stands between that visitor and a frustrating ten minutes. This guide covers the parts that matter most in a Delhi NCR township or society: the gate, tower names and numbers, parking, and how it all reads at night.",
    ),
    p(
      "It is written for developers planning a new project, and for RWAs and facility teams fixing an existing one. If you want the background first, read our guide on [what wayfinding is](/journal/what-is-wayfinding).",
    ),

    h2('Start with who is arriving'),
    p(
      "A township has more kinds of visitors than most people expect. Residents, of course, who stop reading signs after the first week. But also guests, cab drivers, delivery riders, domestic staff, maintenance crews, ambulances, movers and prospective buyers on a site visit.",
    ),
    p(
      "Each of them comes in through a gate, needs to find one tower, and often one basement or one lift. Most arrive in a vehicle. Many arrive after dark. Very few have been there before. Your signs are for them.",
    ),
    p(
      "So before designing a single sign board, list the routes: main gate to each tower, gate to visitor parking, gate to clubhouse, basement to each lift core, service gate to the back-of-house areas. Then mark every point where someone has to choose a direction. Those are the places that need a sign. Everywhere else, less is better.",
    ),

    h2('The gate'),
    p(
      "The gate is the township's first impression and its first decision point. It usually needs to do three things.",
    ),
    ul([
      "**Identify the project.** The township's name, readable from the road, so a cab driver knows they have arrived.",
      "**Separate the traffic.** Which lane is for residents, which for visitors, which for deliveries or service vehicles, before the driver reaches the boom barrier.",
      "**Orient the visitor.** A simple site map just inside the gate, showing towers, internal roads and visitor parking the way they look from that spot, with a clear \"you are here\".",
    ]),
    p(
      "If the township has more than one gate, number or name them, and use the same names on the map, on the sign at each gate, and in what the society tells residents to share with their guests.",
    ),

    h2('Tower names and numbers'),
    p(
      "This is where most townships go wrong, and it is the cheapest thing to get right, because it is a decision, not a material.",
    ),
    h3('Pick one system and stick to it'),
    p(
      "Towers might be numbered (T1, T2), lettered (Tower A, Tower B) or named. Names give a project character, but they are harder to find in order. If you use names, pair each one with a number or letter. At [Kaamya Greens](/work/kaamya-greens) in Greater Noida, a tower pylon reads \"T1 Diamond\", so a visitor can follow either the name or the number.",
    ),
    p(
      "Whatever you choose, use it everywhere: on the tower pylon, the building letters, the site map, the basement lift lobby, the lift itself, the flat number format and the marketing brochure. The moment one place says \"Tower 3\" and another says \"Emerald\", visitors are lost.",
    ),
    h3('Make each tower visible from where people approach'),
    ul([
      "A tower identification pylon near each tower entrance, readable from the internal road a driver uses.",
      "Building identification on the tower itself, like the brass Sapphire letters with a halo at Kaamya Greens.",
      "The tower name or number repeated at the drop-off and at the lift lobby, including in the basement.",
    ]),
    h3('Make flat numbers predictable'),
    p(
      "Delivery riders and guests should be able to work out where a flat is from its number alone. A consistent format that includes the tower, the floor and the unit, used the same way across every tower, saves a lot of phone calls. Put a floor directory in each lift lobby showing which flats are on that floor and which way to turn.",
    ),

    h2('Internal roads and footpaths'),
    p(
      "Drivers and pedestrians read signs differently. A driver needs larger text, fewer words and earlier warning. A pedestrian can stop and read a map.",
    ),
    p(
      "That is why the exterior sign family at Kaamya Greens has separate vehicular and pedestrian pylons, alongside area identification signs. As a rule, a vehicular sign should sit before the turn, not at it. Pedestrian signs can carry more destinations, such as the clubhouse, play areas and the next tower.",
    ),
    p(
      "Keep the number of destinations on any single sign small. If a sign needs to list every tower, it is usually in the wrong place, and a map would do the job better.",
    ),

    h2('Parking'),
    p(
      "Basements are where townships really lose people. Every pillar looks the same, the ramps curve, and nobody remembers which level they parked on.",
    ),
    ul([
      "**Mark the entrance clearly.** A parking entrance sign with the clearance height and a clearance bar. At Kaamya Greens the parking entrance sign is a suspended brass panel with a clearance bar and a NO EXIT message on the reverse, so drivers coming the wrong way are told before they commit.",
      "**Give each level an identity.** A level number large enough to see from the car, repeated on pillars. Some projects give each basement level its own colour; at our [Central Square](/work/central-square) project in North Delhi, currently in progress, each basement level has a colour carried across signs and markers.",
      "**Lead people to the right lift.** In a basement shared by several towers, sign each lift core with the tower it serves, and point to it from the parking aisles.",
      "**Sign the way out.** Exit routes for vehicles and for people on foot both need to be obvious, for everyday use and for emergencies.",
    ]),

    h2('Night visibility'),
    p(
      "Many visitors arrive after dark: cabs after office hours, deliveries at dinner time, relatives off a late train. A township that is easy to navigate at noon can become a maze at night.",
    ),
    p(
      "At Kaamya Greens the tower pylons have lit text, designed to read by day and by night. When you plan illumination, think about:",
    ),
    ul([
      "**Which signs need light.** The gate identity, the site map, tower pylons and parking entrances matter most. Not every sign needs it.",
      "**How it is lit.** Lit text, halo lighting behind letters and external lighting all read differently. Test them at the viewing distance drivers will have.",
      "**Neighbours.** Signs near balconies and bedroom windows should not shine into flats.",
      "**Maintenance.** Lights fail. Plan for access to replace them, and decide who is responsible for checking them.",
    ]),

    h2('Inside the towers'),
    p(
      "Inside, signs are read at arm's length: lift lobby directories, floor numbers, flat numbers, stair and fire exit signs, and back-of-house rooms like electrical and pump rooms. These should follow the same typefaces, arrows and colours as the exterior signs, so the whole township feels like one place.",
    ),
    p(
      "Think about residents and visitors with low vision too. At Kaamya Greens the interior identification and direction signs are brass on matt grey with braille.",
    ),

    h2('Materials that suit the place'),
    // UNSURE: "before settling on the brass-and-grey system" infers the order of decisions from the finish exploration images; confirm.
    p(
      "Township signs live outdoors for years, through summer sun, monsoon rain and dust. Pick materials and finishes that will age well and are easy to clean, and test the finish before committing. For Kaamya Greens we explored more than one finish, including a dark panel with a brass edge and a rust-textured panel, before settling on the brass-and-grey system.",
    ),
    p(
      "Materials are also where the township's brand shows up. Brass, stone, coloured metal or timber each say something different about a project. That is where [spatial branding](/services/spatial-branding) comes in.",
    ),

    h2('Plan it as one system'),
    p(
      "The most useful thing a developer can do is plan township signage early, as one system, with every sign placed on the plan and coded by type. At Kaamya Greens, every sign in an apartment block was placed on the layout and coded by its sign family.",
    ),
    p(
      "For an existing society, the same approach works in reverse: audit what is there, fix the names first, then replace signs in a planned order rather than one complaint at a time.",
    ),
    p(
      "We design the system, prepare drawings and specifications for fabrication, and supervise fabrication and installation with the fabricators. You can read more on our [wayfinding and signage](/services/wayfinding-signage) and [real estate](/sectors/real-estate) pages, or in the [FAQ](/faq).",
    ),

    p(
      "Planning a township, or tired of guests calling from the gate? [Start a project](/contact) with us, or [chat on WhatsApp](https://wa.me/918383027996) and tell us about your site.",
    ),
  ],
  sources: [],
  services: ['wayfinding-signage', 'spatial-branding'],
  sectors: ['real-estate'],
  projects: ['kaamya-greens', 'central-square'],
}
