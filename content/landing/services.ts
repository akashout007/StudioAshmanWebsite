import { h2, h3, ol, p, ul } from '@/lib/content'
import type { Landing } from './types'

export const SERVICE_PAGES: Landing[] = [
  // ---------------------------------------------------------------------------------------------
  // Wayfinding & Signage
  // ---------------------------------------------------------------------------------------------
  {
    path: '/services/wayfinding-signage',
    title: 'Wayfinding & Signage Design in Delhi NCR | Ashman Studio',
    description:
      'Wayfinding signage design in Delhi NCR for hospitals, malls and townships: bilingual sign boards, drawings and fabrication supervision. New Delhi studio.',
    label: 'Wayfinding & Signage',
    h1: '*Wayfinding* and signage design in Delhi NCR',
    lede:
      'We plan and design wayfinding and sign boards for hospitals, malls, townships and commercial buildings, so visitors find their way without having to ask.',
    body: [
      h2('Who wayfinding and signage design is for'),
      p(
        'You need wayfinding when people arrive somewhere they have never been and have to find their way on their own. That covers hospitals, malls, townships, residential towers, commercial complexes, offices and campuses across Delhi NCR and North India.',
      ),
      p(
        'We work with developers, hospital administrations, mall management teams, architects and interior designers. Some clients come to us at the drawing stage. Others come when a building is already open and visitors keep getting lost. Both are workable, though joining early gives the signs better walls, power and sightlines.',
      ),
      p(
        'If you are planning a [hospital](/sectors/hospitals), a [residential or township project](/sectors/real-estate) or a [mall or mixed-use development](/sectors/malls-mixed-use), our sector pages go into the details of each.',
      ),

      h2('The problems we solve'),
      p(
        'Most confusing buildings do not lack signs. They have plenty of sign boards, added one at a time as complaints came in, each saying something slightly different. What is missing is a plan behind them.',
      ),
      ul([
        'Visitors and patients stopping at the reception desk to ask for directions',
        'Towers, blocks, floors and plazas whose names change from one sign to the next',
        'Parking that is easy to enter and hard to leave',
        'Hindi added later as an afterthought, too small to read or missing altogether',
        'Signs that clash with the architecture or the brand, or sit where nobody looks',
        'Fabricators working from a rough sketch, so the built signs drift from the design',
      ]),
      p(
        'Wayfinding fixes this by deciding first where people make decisions, what every place is called and which sign goes where. Our short guide on [what wayfinding is](/journal/what-is-wayfinding) explains the idea in plain terms.',
      ),

      h2('What is included'),
      p('Every project is scoped to the site, but a full wayfinding and signage design project usually covers:'),
      ul([
        'A site audit or drawing review to map arrival points, entrances, lifts, corridors and parking',
        'A naming and numbering plan for towers, blocks, floors, zones and rooms',
        'A sign family: pylons, facade and building letters, directional signs, directories, room and door signs, parking signs and regulatory signs',
        'Bilingual Hindi and English layouts, with pictograms for visitors who may not read either script',
        'Location plans showing where every sign goes and exactly what it says',
        'Drawings and specifications for fabrication: sizes, materials, finishes, fixing and illumination',
        'Supervision of fabrication and installation with your fabricators',
      ]),
      p(
        'If your building also needs a brand, we can create the [brand identity](/services/brand-identity) first so the signage carries it. Facades, entrances and environmental graphics are covered under [spatial branding](/services/spatial-branding).',
      ),

      h2('How the process works'),
      p(
        'Every project moves through the same four stages, set out in more detail on our page about [how we work](/studio#how-we-work).',
      ),
      ol([
        '**Discover.** We audit the site or your drawings and run a workshop with the people who run the building.',
        '**Story and identity.** We agree the names, the tone and the visual language the signs will use.',
        '**Design the system.** We design the sign family, place every sign on plan and write every message.',
        '**Build.** We prepare drawings and specifications for fabrication, then supervise fabrication and installation with fabricators.',
      ]),
      p(
        'We design and specify; fabricators build and install. Staying involved through that last stage is what keeps the finished sign boards true to the approved drawings.',
      ),

      h2('What we need from you'),
      ul([
        'Architectural and interior drawings, ideally in CAD: floor plans, sections and elevations',
        'Site access for an audit, or recent photographs if the building is still under construction',
        'Your brand assets: logo files, colours and any existing brand guidelines',
        'A list of departments, towers, units or tenants, with the names you actually use for them',
        'Contacts for your architect, interior designer, MEP and facility teams',
        'One or two decision-makers who can approve names, layouts and materials',
        'Any requirements the signage must support, such as fire safety, or Kayakalp and NABH for hospitals',
      ]),

      h2('Wayfinding brand stories'),
      p(
        'At [Mall of Expressway](/work/mall-of-expressway) in Greater Noida, a retail mall with studio apartments, the built signage includes halo-lit letters, pylons, parking gantries and floor graphics. At [Kaamya Greens](/work/kaamya-greens), a mixed-use residential development also in Greater Noida, it includes lit tower pylons, brass building letters, parking and braille signs.',
      ),
      p(
        '[Central Square](/work/central-square), a three-plaza commercial complex in North Delhi, is in progress, with facade letters, plaza colours, pylons and parking signage. [Regency Kanpur Hospital](/work/regency-hospital) is a concept: a bilingual Hindi and English wayfinding scheme with a gate, drop-off and corridor sign family for a hospital campus.',
      ),
      p(
        'Have a question first? Our [FAQ](/faq) covers costs, timelines and languages. When you are ready, [tell us about your building](/contact).',
      ),
    ],
    faqs: ['signageVsWayfinding', 'bilingual', 'fabrication', 'architects', 'cost'],
    projects: ['mall-of-expressway', 'kaamya-greens', 'central-square', 'regency-hospital'],
    articles: ['what-is-wayfinding'],
    service: 'wayfinding-signage',
    serviceType: 'Wayfinding and signage design',
  },

  // ---------------------------------------------------------------------------------------------
  // Brand Identity
  // ---------------------------------------------------------------------------------------------
  {
    path: '/services/brand-identity',
    title: 'Brand Identity Design Agency in Delhi | Ashman Studio',
    description:
      'Brand identity design agency in New Delhi building brands from scratch: strategy, name, logo and story. Working with founders in Noida, Gurgaon and NCR.',
    label: 'Brand Identity',
    h1: '*Brand identity* design agency in Delhi',
    lede:
      'We build brand identities from scratch: the strategy, the name, the logo and the story, then carry them into every place your brand lives.',
    body: [
      h2('Who brand identity design is for'),
      p(
        'You might be opening a restaurant, launching a product, starting a practice or building a project that needs a name people remember. Or your business has grown, and its logo, menu, website and sign board no longer look like they belong together.',
      ),
      p(
        'Ashman Studio is a brand identity design agency with its head studio in Chittaranjan Park, New Delhi, and a Gulf studio in Dubai. Whether you are in South Delhi or looking for a branding studio in Noida or Gurgaon, we work with founders and teams across Delhi NCR, and further across Uttar Pradesh, Punjab, Haryana, Chandigarh and Rajasthan.',
      ),

      h2('The problems we solve'),
      ul([
        'A logo made in a hurry that does not hold up on a facade, a cup or a phone screen',
        'No clear story, so every post, menu and brochure says something different',
        'Colours and fonts that change each time a new vendor makes something',
        'A brand that looks fine online but falls flat in the physical space',
        'A name or look that sounds like everyone else in the market',
      ]),
      p(
        'A brand identity is more than a logo. It is the story you tell, and the system that keeps every touchpoint telling it the same way.',
      ),

      h2('What is included'),
      p('We build identities from the first idea. Depending on what you need, that includes:'),
      ul([
        'Brand strategy and positioning, worked out in a workshop with you',
        'Naming, where the brand needs one',
        'The brand story: what you stand for, said in plain words',
        'Logo and wordmark, with versions for different sizes and uses',
        'Colour palette, typography and supporting graphics, illustration or a mascot',
        'Brand guidelines your team and vendors can follow',
        'First applications such as visiting cards, stationery, social media templates, menus or packaging',
      ]),
      p(
        'From there, the identity carries into [digital and brand collateral](/services/digital-brand-collateral), [spatial branding](/services/spatial-branding) for your facade and interiors, and [wayfinding and signage](/services/wayfinding-signage) for larger buildings. Because we design all of these, nothing gets lost between the logo file and the shopfront.',
      ),

      h2('How the process works'),
      p(
        'We follow four stages on every project, described in more detail on our page about [how we work](/studio#how-we-work).',
      ),
      ol([
        '**Discover.** A brand workshop with you and your team, and a look at your market, competitors and existing material.',
        '**Story and identity.** We write the narrative and design the visual system that expresses it.',
        '**Design the system.** We apply the identity across digital, print and space together, so nothing is designed in isolation.',
        '**Build.** Where the brand goes into a physical space, we prepare drawings and specifications, then supervise fabrication and installation with fabricators.',
      ]),
      p(
        'The story comes before the logo. Once you agree what the brand stands for, design decisions become much easier to make and to explain to everyone else.',
      ),

      h2('What we need from you'),
      ul([
        'Time with the founder or decision-makers for the brand workshop',
        'What you know about your customers, your competitors and the market you are entering',
        'Any existing logo, colours, photographs or material, even if you plan to replace them',
        'Where the brand will live first: a shopfront, packaging, social media, a website or a building',
        'Your launch or opening date, so we can plan the stages around it',
        'One person who gathers feedback and gives final approval',
      ]),

      h2('Brand stories we have built'),
      p(
        '[Bollywood Kabab](/work/bollywood-kabab) is a kebab restaurant in Greater Noida with a cinema-inspired identity: an Art Deco wordmark carried into facade signage with channel letters, menus and table tents. For [ArtNest Studio](/work/artnest-studio), a community art studio in Faridabad, we built a mascot-led identity with a wordmark, a bird mascot, colours, social posts, cards and merchandise.',
      ),
      p(
        '[Delhigrapher](/work/delhigrapher), a wedding photography practice in New Delhi, has a handwritten identity with seals, visiting cards, a proposal, stickers and a website. For [Chopra\'s Lemon Soda](/work/chopra-soda), a soda bar in Zira, Punjab, the brand collaterals include a lemon badge, a menu, cups, takeaway packaging and staff uniforms.',
      ),
      p(
        'Opening a food business? Our [restaurants and cafés](/sectors/restaurants) page goes further. Read the [FAQ](/faq) for common questions, or [start a conversation with us](/contact).',
      ),
    ],
    faqs: ['identityFromScratch', 'spatialBranding', 'cities', 'timeline', 'start'],
    projects: ['bollywood-kabab', 'artnest-studio', 'delhigrapher', 'chopra-soda'],
    articles: [],
    service: 'brand-identity',
    serviceType: 'Brand identity design',
  },

  // ---------------------------------------------------------------------------------------------
  // Spatial Branding
  // ---------------------------------------------------------------------------------------------
  {
    path: '/services/spatial-branding',
    title: 'Spatial Branding Studio in Delhi NCR | Ashman Studio',
    description:
      'Spatial branding studio in New Delhi: facade signage, entrances, interiors and office branding in Gurgaon, Noida and Delhi NCR, designed as one story.',
    label: 'Spatial Branding',
    h1: '*Spatial branding* for facades, interiors and offices',
    lede:
      'We carry your brand off the screen and into real places, from shopfront signage to reception walls, so visitors feel the brand, not just see the logo.',
    body: [
      h2('Who spatial branding is for'),
      p(
        'Spatial branding is for any brand that people meet in a real place: a restaurant facade on a busy market road, a mall entrance, a residential tower lobby, an office floor or a commercial plaza. If the space is where customers form their first impression, the space has to carry the brand.',
      ),
      p(
        'We work with restaurant and café owners, developers, mall teams, offices and lifestyle brands across Delhi NCR, including Gurugram, Noida and Greater Noida, and further across Uttar Pradesh, Punjab, Haryana, Chandigarh and Rajasthan. Our head studio is in Chittaranjan Park, New Delhi, and our Gulf studio is in Dubai.',
      ),
      p(
        'For office branding in Gurgaon or Noida, the same thinking applies: reception walls, meeting room names, floor graphics and the signage that guides visitors from the lift lobby to the right desk.',
      ),

      h2('The problems we solve'),
      p(
        'Many brands look sharp on Instagram and ordinary in person. The logo arrives on the facade as a flat panel, the interior tells a different story, and the sign boards come from a fabricator\'s catalogue.',
      ),
      ul([
        'Facade signage that disappears at night or among the neighbouring shops',
        'Interiors that feel generic, with the brand reduced to a logo on one wall',
        'Signs, menus, graphics and uniforms that look like they belong to different brands',
        'Brand guidelines written for screens that say nothing about materials, scale or light',
        'Fabricated signs that do not match what was approved on paper',
      ]),
      p(
        'We treat the space as one more place the brand story is told, designed together with everything else the brand puts out.',
      ),

      h2('What is included'),
      ul([
        'Facade signage design: shopfront and building letters, channel letters, halo-lit letters, pylons and sign boards',
        'Entrance and reception branding',
        'Environmental graphics for walls, floors, ceilings and glazing',
        'Office branding: reception walls, meeting room names, floor graphics and directional signs',
        'Wayfinding where the space needs it, planned as part of the same system',
        'Material, colour, finish and illumination specifications',
        'Drawings for fabrication, and supervision of fabrication and installation with fabricators',
      ]),
      p(
        'Spatial branding works best when the brand is clear first. If you are starting out, we can create the [brand identity](/services/brand-identity) too. For larger buildings where finding the way is the main problem, see [wayfinding and signage design](/services/wayfinding-signage), and our guide on [what wayfinding is](/journal/what-is-wayfinding).',
      ),

      h2('How the process works'),
      p(
        'Every project moves through the same four stages, set out on our page about [how we work](/studio#how-we-work).',
      ),
      ol([
        '**Discover.** A site audit and a brand workshop, so we understand the space, the street and the people who use it.',
        '**Story and identity.** We agree the narrative the space should tell and the visual system it will use.',
        '**Design the system.** We design the facade, interiors and graphics alongside your digital and print work, so they read as one.',
        '**Build.** We prepare drawings and specifications, then supervise fabrication and installation with fabricators.',
      ]),
      p(
        'Coordination matters as much as design here. We work with your architect, interior designer and facility team so signs get the right walls, power and sightlines instead of being added at the end.',
      ),

      h2('What we need from you'),
      ul([
        'Drawings of the space: floor plans, elevations and the facade, plus any landlord or mall guidelines for shopfront signage',
        'Site access, or clear photographs and measurements of the facade and interior',
        'Your brand assets: logo files, colours, fonts and guidelines, if you have them',
        'Introductions to your architect, interior designer and MEP team',
        'Your opening or handover date',
        'One decision-maker who can approve designs, materials and samples',
      ]),

      h2('Brand stories in real spaces'),
      p(
        'For [Bollywood Kabab](/work/bollywood-kabab), a kebab restaurant in Greater Noida, we created a cinema-inspired brand identity and facade signage: an Art Deco wordmark, channel letters, menus and table tents. Restaurant owners can read more on our [restaurants and cafés](/sectors/restaurants) page.',
      ),
      p(
        'At [Mall of Expressway](/work/mall-of-expressway) and [Kaamya Greens](/work/kaamya-greens), both built in Greater Noida, the brand shows up in halo-lit letters, lit tower pylons and brass building letters. [Central Square](/work/central-square), a three-plaza commercial complex in North Delhi, is in progress, with facade letters and plaza colours. See also [malls and mixed-use](/sectors/malls-mixed-use) and [real estate](/sectors/real-estate).',
      ),
      p(
        'Questions about materials, approvals or timelines? Start with our [FAQ](/faq), or [share your space with us](/contact).',
      ),
    ],
    faqs: ['spatialBranding', 'fabrication', 'architects', 'timeline', 'cities'],
    projects: ['bollywood-kabab', 'mall-of-expressway', 'kaamya-greens', 'central-square'],
    articles: ['what-is-wayfinding'],
    service: 'spatial-branding',
    serviceType: 'Spatial branding',
  },

  // ---------------------------------------------------------------------------------------------
  // Digital & Brand Collateral
  // ---------------------------------------------------------------------------------------------
  {
    path: '/services/digital-brand-collateral',
    title: 'Brand Collateral & Packaging Design, Delhi | Ashman Studio',
    description:
      'Brand collateral design in Delhi: packaging, menus, social media posts, cards and uniforms designed as one family with print-ready files. New Delhi studio.',
    label: 'Digital & Collateral',
    h1: 'Brand collateral design in Delhi: *packaging*, print and social',
    lede:
      'Menus, packaging, cards, posts and uniforms designed as one family, so everything your brand puts out tells the same story.',
    body: [
      h2('Who brand collateral design is for'),
      p(
        'Brand collateral is everything your brand puts out: menus, packaging, visiting cards, social media posts, websites, posters, uniforms and merchandise. It is the part of the brand your customers hold, scroll through and carry home.',
      ),
      p(
        'We design collateral for restaurants and cafés, product brands, studios and creative practices. Our head studio is in Chittaranjan Park, New Delhi, and we work across Delhi NCR and North India, with a Gulf studio in Dubai.',
      ),

      h2('The problems we solve'),
      ul([
        'A menu, a carton and an Instagram grid that look like three different brands',
        'Packaging that does not stand out on a shelf or explain the product clearly',
        'Social media posts made one at a time, with no templates or consistent look',
        'Printed material that looks right on screen and wrong on paper',
        'Every new vendor reinventing your colours and fonts',
      ]),
      p(
        'Good collateral starts from a clear identity and a set of rules, so every new piece is quicker to make and still looks like you.',
      ),

      h2('What is included'),
      p('We scope each project to what your brand actually needs. The work usually falls into two groups.'),
      h3('Print and packaging'),
      ul([
        'Packaging design: labels, cartons, dielines, cups and takeaway packaging',
        'Menus, menu screens, table tents and in-store print',
        'Visiting cards, stationery, proposals and seals',
        'Posters and launch material',
        'Uniforms, merchandise, tote bags and stickers',
        'Print-ready artwork and files for your printers and vendors',
      ]),
      h3('Digital and social media'),
      ul([
        'Social media design: how your profile looks, post and story templates, launch posts',
        'Website design in line with the brand',
      ]),
      p(
        'Social media design matters more than most brands expect, because it is often where customers meet you first. We design templates your team can reuse, so new posts match the menu, the packaging and the shopfront without starting from scratch each time.',
      ),
      p(
        'If you do not yet have an identity, we start with [brand identity design](/services/brand-identity). Where the brand also lives on a facade or in an interior, the collateral connects to our [spatial branding](/services/spatial-branding) work, so the cup, the menu and the shopfront match.',
      ),

      h2('How the process works'),
      p(
        'Collateral follows the same four stages as everything we do, set out on our page about [how we work](/studio#how-we-work).',
      ),
      ol([
        '**Discover.** We review your brand, your products and where each piece will be seen or used.',
        '**Story and identity.** We confirm the story and the visual system, or build them if they do not exist yet.',
        '**Design the system.** We design the collateral as a family, with templates where you will need to make more.',
        '**Build.** We prepare print-ready files and specifications for your printers and packaging vendors.',
      ]),
      p(
        'Designing pieces as a family, rather than one at a time, is what keeps a brand consistent once it is out in the world.',
      ),

      h2('What we need from you'),
      ul([
        'Your brand assets: logo files, colours, fonts and guidelines',
        'Product details and any text that must appear on the label or carton',
        'The full menu text, if we are designing a menu',
        'Packaging sizes, and dielines or specifications from your printer or manufacturer',
        'Product photographs, or samples to work from',
        'Your social media handles, and examples of posts you like and dislike',
        'One decision-maker for approvals',
      ]),

      h2('Brand stories in collateral'),
      p(
        'For [Chopra\'s Lemon Soda](/work/chopra-soda), a soda bar in Zira, Punjab, we designed a lemon badge, a menu and menu screen, cups, takeaway packaging and staff uniforms. For [Intiva](/work/intiva), a foaming intimate wash, we created the brand identity and packaging: a serif wordmark, colour palette, bottle label artwork, carton dieline and product imagery.',
      ),
      p(
        '[ArtNest Studio](/work/artnest-studio) in Faridabad uses its bird mascot across social posts, cards and merchandise, and [Delhigrapher](/work/delhigrapher) in New Delhi carries its handwritten wordmark onto visiting cards, a proposal, stickers and a website.',
      ),
      p(
        'Running a restaurant or café? See our [restaurants and cafés](/sectors/restaurants) page. For other questions, read the [FAQ](/faq) or [send us your brief](/contact).',
      ),
    ],
    faqs: [
      'identityFromScratch',
      {
        q: 'Do you design packaging?',
        a: 'Yes. For Intiva, a foaming intimate wash, we designed the brand identity and packaging: a serif wordmark, colour palette, bottle label artwork, carton dieline and product imagery. For Chopra\'s Lemon Soda, a soda bar in Zira, Punjab, we designed cups and takeaway packaging.',
      },
      {
        q: 'Do you design menus and social media posts?',
        a: 'Yes. For Chopra\'s Lemon Soda we designed the menu and menu screen, and for Bollywood Kabab in Greater Noida, menus and table tents. For ArtNest Studio, a community art studio in Faridabad, we designed social posts, cards and merchandise.',
      },
      'timeline',
      'start',
    ],
    projects: ['chopra-soda', 'intiva', 'artnest-studio', 'delhigrapher'],
    articles: [],
    service: 'digital-collateral',
    serviceType: 'Brand collateral and packaging design',
  },
]
