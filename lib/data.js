export const siteConfig = {
  name: 'Ark Handyman',
  phone: '(303) 945-1223',
  phoneHref: 'tel:+13039451223',
  email: 'chadfopma@arkhandymanpro.com',
  address: 'Ooltewah, TN',
  url: 'https://www.arkhandymanpro.com',
  description:
    'Licensed and insured handyman services in Hamilton County, TN. Specializing in drywall repair, painting, tile installation, and general home repairs.',
}

export const services = [
  {
    slug: 'drywall-repair',
    shortTitle: 'Drywall Repair',
    title: 'Drywall Patch & Repair',
    tagline: 'Seamless repairs that blend right in.',
    description:
      "Whether you're dealing with nail holes, water damage, or larger cracks, Ark Handyman delivers drywall repairs that are virtually invisible. We take the time to texture-match and blend every patch so your walls look like new.",
    // Stock photo: Sasun Bughdaryan on Unsplash (Unsplash License, free for commercial use)
    image: 'https://images.unsplash.com/photo-1768839725085-829e6ac7ac26?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'Applying joint compound with a taping knife and mud pan to patch drywall',
    included: [
      'Nail hole and screw hole patching',
      'Crack filling and sealing',
      'Water damage repair and replacement',
      'Texture matching (knockdown, orange peel, smooth)',
      'Small to large hole repair',
      'Sanding and priming for paint-ready surface',
    ],
    faq: [
      {
        question: 'How long does drywall repair take?',
        answer:
          'Most small repairs take 1-2 hours. Larger patches with texture matching may take a full day to allow for proper drying time between coats.',
      },
      {
        question: 'Can you match my existing wall texture?',
        answer:
          'Yes. Texture matching is one of our specialties. We match their drywall texture before applying to your wall to make sure it blends perfectly.',
      },
      {
        question: 'Do I need to paint after the repair?',
        answer:
          "You will need to paint the repaired area for a perfect color match. We'll leave the area primed and ready, or we can handle the painting too.",
      },
      {
        question: 'What causes drywall cracks?',
        answer:
          'Cracks usually result from house settling, temperature changes, or impact. Hairline cracks are cosmetic; wider cracks may indicate structural movement worth evaluating.',
      },
      {
        question: 'Can you repair water-damaged drywall?',
        answer:
          'Absolutely. We cut out the damaged section, address any underlying moisture issues, install new drywall, and seamlessly blend it with the surrounding area.',
      },
    ],
  },
  {
    slug: 'painting',
    shortTitle: 'Painting',
    title: 'Interior & Exterior Painting',
    tagline: 'Fresh color, flawless finish.',
    description:
      'A fresh coat of paint is the fastest way to transform a space. Ark Handyman handles interior and exterior painting with careful prep work, clean lines, and a finish that lasts. We protect your furniture and floors and leave your home cleaner than we found it.',
    image: '/images/vynil-kitchen-floor-portfolio.webp',
    imageAlt: 'Interior painting project by Ark Handyman in Ooltewah, TN',
    included: [
      'Interior room and accent wall painting',
      'Exterior siding and trim painting',
      'Ceiling painting',
      'Surface prep, priming, masking, and cleanup',
    ],
    faq: [
      {
        question: 'Do you supply the paint?',
        answer:
          'We are more than happy to pick up the paint you decide on, or you can purchase it yourself.',
      },
      {
        question: 'How do you protect my furniture?',
        answer:
          'We move furniture to the center of the room, cover it with drop cloths, and mask off floors and trim before we start painting.',
      },
      {
        question: 'How many coats do you apply?',
        answer:
          'We typically apply one coat of primer and two coats of finish paint for the best coverage and durability.',
      },
      {
        question: 'Can you paint just one room?',
        answer:
          "Absolutely. Whether it's a single accent wall or a whole-house repaint, every job gets the same attention to detail.",
      },
      {
        question: 'How long before I can move back in?',
        answer:
          "Interior paint is dry to the touch in 1-2 hours and fully cured in 24-48 hours. We'll walk you through the timeline before we start.",
      },
    ],
  },
  {
    slug: 'tile-installation',
    shortTitle: 'Tile Work',
    title: 'Tile Installation',
    tagline: 'Precision tile work for lasting beauty.',
    description:
      'From bathroom floors to kitchen backsplashes, Ark Handyman lays tile that is straight, level, and built to last. We take pride in clean grout lines, proper waterproofing, and layouts that make your space look professionally designed.',
    image: '/images/tile-tub-surround-pebble-accent-full.webp',
    imageFit: 'contain',
    imageAlt: 'Tub surround in white subway tile with a pebble tile accent band and a sliding glass door',
    included: [
      'Bathroom floor and wall tile installation',
      'Kitchen backsplash installation',
      'Shower surround tile',
      'Waterproofing and substrate preparation',
    ],
    faq: [
      {
        question: 'How long does tile installation take?',
        answer:
          'A standard bathroom floor typically takes 1-2 days including setting, grouting, and curing time.',
      },
      {
        question: 'Can you remove old tile first?',
        answer:
          "Yes. Demo and removal is part of our process. We'll take out the old tile, prep the substrate, and install the new tile properly.",
      },
      {
        question: 'What types of tile can you install?',
        answer:
          'Ceramic, porcelain, stone, subway tile, mosaic. If it is a residential tile, we can install it.',
      },
      {
        question: 'Do I need to have my tile on hand before you arrive?',
        answer:
          'Yes, please have your tile purchased and on site before we arrive so we can get started right away.',
      },
    ],
  },
  {
    slug: 'light-fixture-installation',
    shortTitle: 'Light Fixtures',
    title: 'Light Fixture Installation',
    tagline: 'Bright ideas, professionally installed.',
    description:
      'Upgrading your lighting is one of the easiest ways to modernize your home. Ark Handyman installs ceiling fans, pendant lights, vanity fixtures, and more, safely and correctly, without the guesswork.',
    image: '/images/kitchen-lighting-install-portfolio-upright.webp',
    imageAlt: 'Kitchen lighting installation by Ark Handyman in Hamilton County, TN',
    included: [
      'Ceiling fan installation and replacement',
      'Pendant and chandelier hanging',
      'Bathroom vanity light installation',
      'Recessed light installation',
      'Old fixture removal and disposal',
    ],
    faq: [
      {
        question: 'Do I need an electrician for fixture installation?',
        answer:
          "For standard fixture swaps (replacing an existing fixture), a handyman can handle the job. If you need new wiring or a new circuit, we'll refer you to a licensed electrician.",
      },
      {
        question: 'Can you install a ceiling fan where there is no fan?',
        answer:
          "If an existing light box is rated for a fan, or we can access the attic, we can often make it work. We'll assess the situation on site.",
      },
      {
        question: 'How long does fixture installation take?',
        answer:
          'Most standard fixtures take 30-60 minutes each. Chandeliers with assembly may take longer.',
      },
      {
        question: 'Do you supply the fixtures?',
        answer:
          "You supply the fixture of your choice, and we handle the installation. We're also happy to offer recommendations.",
      },
      {
        question: 'Can you install dimmer switches?',
        answer:
          'Yes. We can install dimmer switches alongside new fixtures or as a standalone upgrade.',
      },
    ],
  },
  {
    slug: 'sink-toilet-installation',
    shortTitle: 'Plumbing Fixtures',
    title: 'Sink & Toilet Installation',
    tagline: 'Leak-free installs you can count on.',
    description:
      'Upgrading a bathroom or kitchen? Ark Handyman handles sink and toilet installations cleanly and correctly. We disconnect the old fixture, install the new one with proper sealing and connections, and confirm everything works before we leave.',
    image: '/images/double-vanity-two-sinks-faucets.webp',
    imageAlt: 'Double bathroom vanity with two undermount sinks and brushed nickel faucets',
    included: [
      'Toilet replacement',
      'Bathroom sink and vanity installation',
      'Kitchen sink replacement',
      'Faucet installation and replacement',
      'Supply line replacement',
      'Old fixture removal and disposal',
    ],
    faq: [
      {
        question: 'Will there be a mess?',
        answer:
          'We shut off the water, drain the lines, and protect the area before starting. We clean up completely when done.',
      },
      {
        question: 'Can you fix a running toilet?',
        answer:
          'Yes. We can replace internal components (flapper, fill valve, flush valve) to stop a running toilet without replacing the whole unit.',
      },
      {
        question: 'Do I need to buy the fixtures first?',
        answer:
          "Yes, please have your new toilet, sink, or faucet on hand before we arrive. We'll make sure it's installed correctly.",
      },
      {
        question: 'How long does toilet or sink installation take?',
        answer:
          'Most installs take 1-2 hours. Old corroded connections may take a bit longer.',
      },
      {
        question: 'Can you handle minor plumbing issues?',
        answer:
          "We handle standard fixture installations and minor repairs. For major plumbing work, we'll refer you to a licensed plumber.",
      },
    ],
  },
  {
    slug: 'flooring',
    shortTitle: 'Flooring',
    title: 'Flooring Installation',
    tagline: 'Beautiful floors from the ground up.',
    description:
      'New flooring changes everything. Ark Handyman installs LVP, laminate, hardwood, and more with precision and care. We prep the subfloor, nail the transitions, and leave you with floors that look great and perform even better.',
    image: '/images/kitchen-flooring-portfolio-upright.webp',
    imageAlt: 'Kitchen flooring installation by Ark Handyman in Hamilton County, TN',
    included: [
      'Luxury vinyl plank (LVP) installation',
      'Laminate flooring installation',
      'Hardwood and engineered hardwood installation',
      'Subfloor prep and leveling',
      'Transition strip installation',
      'Old flooring removal',
    ],
    faq: [
      {
        question: 'What types of flooring do you install?',
        answer:
          'We install LVP, laminate, engineered hardwood, and solid hardwood. For tile flooring, see our tile installation service.',
      },
      {
        question: 'Do I need to buy the flooring first?',
        answer:
          "Yes, please have the flooring material on hand before we arrive. We'll calculate how much you need and can make recommendations.",
      },
      {
        question: 'Do you remove old flooring?',
        answer:
          'Yes. We can remove carpet, old vinyl, or old laminate as part of the project.',
      },
      {
        question: 'How long does flooring installation take?',
        answer:
          'A 200 sq. ft. room typically takes 4-6 hours including prep. Larger projects may span multiple days.',
      },
      {
        question: 'Does the flooring need to acclimate?',
        answer:
          "Most flooring products should acclimate in the room for 24-48 hours before installation. We'll walk you through the process.",
      },
    ],
  },
  {
    slug: 'general-repairs',
    shortTitle: 'General Repairs',
    title: 'General Home Repairs',
    tagline: 'One call fixes it all.',
    description:
      'Got a growing to-do list? Ark Handyman is your one-call solution for all those small-to-medium repairs around the house. From squeaky doors to leaky caulk to broken trim, we knock out your list so you can enjoy your home again.',
    image: '/images/mirror-towel-ring-vanity-install-full.webp',
    imageFit: 'contain',
    imageAlt: 'Bathroom with a newly hung mirror, towel ring and vanity with a brushed nickel faucet',
    included: [
      'Door and window repairs',
      'Caulking and weatherstripping',
      'Trim and molding repair',
      'Cabinet hardware and hinge repair',
      'Deck and fence repair',
    ],
    faq: [
      {
        question: 'Can I have multiple small repairs done in one visit?',
        answer:
          "That's our specialty! We can knock out a whole list of repairs in a single visit. Just let us know what you need when you call.",
      },
      {
        question: 'What is your minimum service call?',
        answer:
          "We have a 1-hour minimum. Many small repairs can be completed within that hour, and we'll let you know upfront if something will take longer.",
      },
      {
        question: 'Do you fix squeaky floors?',
        answer:
          'Squeaky floor repairs are only performed when the flooring itself is being replaced or redone as part of the same project.',
      },
      {
        question: 'Can you help me figure out what is wrong?',
        answer:
          "Of course. Sometimes the hardest part is diagnosing the issue. We'll give you an honest assessment and recommendation.",
      },
    ],
  },
]

export const serviceAreas = [
  {
    slug: 'ooltewah',
    name: 'Ooltewah',
    state: 'TN',
    mapUrl: 'https://maps.google.com/maps?q=Ooltewah,TN&output=embed&z=13',
    description:
      "Ooltewah is one of Hamilton County's fastest-growing communities, and Ark Handyman is proud to be based right here in Ooltewah. Whether you're in a newer subdivision or an established neighborhood, we bring the same quality and care to every project.",
    faq: [
      {
        question: 'Do you serve all neighborhoods in Ooltewah?',
        answer:
          'Yes. We serve all areas of Ooltewah including Cambridge Square, Windstone, and surrounding subdivisions.',
      },
      {
        question: 'How quickly can you get to Ooltewah?',
        answer:
          "We're based right in Ooltewah and can typically schedule service within a few days of your call.",
      },
      {
        question: 'Do you charge a travel fee for Ooltewah?',
        answer: 'No travel fee for Ooltewah. It is our home base.',
      },
    ],
  },
  {
    slug: 'collegedale',
    name: 'Collegedale',
    state: 'TN',
    mapUrl: 'https://maps.google.com/maps?q=Collegedale,TN&output=embed&z=13',
    description:
      'Collegedale is a close-knit community where homeowners take pride in their properties. Ark Handyman serves Collegedale residents with honest, reliable repairs and home improvements. No upselling, no surprises, just quality work.',
    faq: [
      {
        question: 'Do you serve all of Collegedale?',
        answer:
          'Yes, we serve the entire Collegedale area including neighborhoods near Southern Adventist University.',
      },
      {
        question: 'Can you do repairs on older homes in Collegedale?',
        answer:
          'Absolutely. Older homes often have unique challenges, and we have the experience to handle them.',
      },
      {
        question: 'Is there a travel fee for Collegedale?',
        answer: 'No. Collegedale is one of our core service areas with no travel surcharge.',
      },
    ],
  },
  {
    slug: 'chattanooga',
    name: 'Chattanooga',
    state: 'TN',
    mapUrl: 'https://maps.google.com/maps?q=Chattanooga,TN&output=embed&z=12',
    description:
      "From the Northshore to East Brainerd, Ark Handyman serves homeowners throughout Chattanooga with the same quality and professionalism that has made us a trusted name in Hamilton County.",
    faq: [
      {
        question: 'What parts of Chattanooga do you serve?',
        answer:
          'We serve most areas of Chattanooga including the Northshore, East Brainerd, Hixson, and other Hamilton County neighborhoods.',
      },
      {
        question: 'Do you work on historic homes in Chattanooga?',
        answer:
          'Yes. We have experience with older and historic homes, including period-appropriate repairs and materials.',
      },
      {
        question: 'Is there a minimum for Chattanooga jobs?',
        answer: 'Our standard 1-hour minimum applies to all service areas.',
      },
    ],
  },
  {
    slug: 'east-brainerd',
    name: 'East Brainerd',
    state: 'TN',
    mapUrl: 'https://maps.google.com/maps?q=East+Brainerd,TN&output=embed&z=13',
    description:
      'East Brainerd is a hub of growing neighborhoods and established homes. Ark Handyman is your local resource for everything from drywall repair to bathroom upgrades in East Brainerd and the surrounding area.',
    faq: [
      {
        question: 'Do you serve East Brainerd?',
        answer: 'Yes. East Brainerd is one of our most frequently served areas.',
      },
      {
        question: 'Can you handle home repairs in new construction neighborhoods?',
        answer:
          'Absolutely. New homes still have punch list items and warranty-style repairs. We can help.',
      },
      {
        question: 'Is there a travel fee for East Brainerd?',
        answer: 'No travel fee for East Brainerd.',
      },
    ],
  },
  {
    slug: 'hixson',
    name: 'Hixson',
    state: 'TN',
    mapUrl: 'https://maps.google.com/maps?q=Hixson,TN&output=embed&z=13',
    description:
      "Hixson homeowners trust Ark Handyman for reliable, fairly priced repairs and improvements. From North Shore Drive to Hixson Pike, we're your local handyman for any project big or small.",
    faq: [
      {
        question: 'Do you serve Hixson?',
        answer: 'Yes. Hixson is within our regular service area.',
      },
      {
        question: 'What services are most popular in Hixson?',
        answer:
          'Drywall repair, painting, and general home maintenance are our most requested services in Hixson.',
      },
      {
        question: 'Is there a travel fee for Hixson?',
        answer: 'No travel fee for Hixson.',
      },
    ],
  },
  {
    slug: 'signal-mountain',
    name: 'Signal Mountain',
    state: 'TN',
    mapUrl: 'https://maps.google.com/maps?q=Signal+Mountain,TN&output=embed&z=13',
    description:
      "Signal Mountain's unique homes and wooded lots deserve a handyman with the skills to match. Ark Handyman proudly serves Signal Mountain residents with quality craftsmanship and honest pricing.",
    faq: [
      {
        question: 'Do you serve Signal Mountain?',
        answer: 'Yes. We regularly work on Signal Mountain.',
      },
      {
        question: 'Can you work on steep or challenging lots?',
        answer: "Yes, we're experienced with the unique challenges of mountain properties.",
      },
      {
        question: 'Is there a travel fee for Signal Mountain?',
        answer:
          "There may be a small travel surcharge depending on your location. We'll be upfront about this when you call.",
      },
    ],
  },
  {
    slug: 'soddy-daisy',
    name: 'Soddy-Daisy',
    state: 'TN',
    mapUrl: 'https://maps.google.com/maps?q=Soddy-Daisy,TN&output=embed&z=13',
    description:
      'Soddy-Daisy homeowners deserve the same quality service as anyone else in Hamilton County. Ark Handyman brings professional repairs and friendly service to Soddy-Daisy and the surrounding lake communities.',
    faq: [
      {
        question: 'Do you serve Soddy-Daisy?',
        answer: 'Yes, including neighborhoods near Lake Chickamauga.',
      },
      {
        question: 'Can you handle lake property repairs?',
        answer:
          'Yes. We have experience with lake properties including moisture-prone areas.',
      },
      {
        question: 'Is there a travel fee for Soddy-Daisy?',
        answer:
          "There may be a small travel surcharge. We'll be transparent about this when you schedule.",
      },
    ],
  },
]

export const testimonials = [
  {
    name: 'Arch Martinez',
    location: 'Hamilton County, TN',
    text: 'Thank you for all your help. We love the work that was done to our home.',
    rating: 5,
  },
  {
    name: 'Shirley Rhodes',
    location: 'Hamilton County, TN',
    text: 'My husband and I had them do a remodel of our kitchen in the fall of 2023. They are great to work with. They answered all our questions, no matter how trivial, were professional, and completed the job in a timely manner. We love our new kitchen. I would recommend them to anyone considering a remodel. Thank you.',
    rating: 5,
  },
  {
    name: 'Arthur Ashman',
    location: 'Hamilton County, TN',
    text: 'Ark Handyman is a fantastic handyman to work with. They helped us with our kitchen remodel and were very flexible on working with us to make sure we reached our desired goals. We replaced some flooring and updated our cabinetry and lighting. It was the professionalism that ensured the success of the project. They really put themselves out there to make sure we, the customer, was happy every step of the way from beginning of project to closure. I can\'t wait to do another project with them.',
    rating: 5,
  },
]

export const faqData = [
  {
    category: 'General Questions',
    items: [
      {
        question: 'Is Ark Handyman licensed and insured?',
        answer:
          'Yes. Ark Handyman is fully licensed and insured in Tennessee. We carry general liability insurance on every job for your protection.',
      },
      {
        question: 'How many years of experience do you have?',
        answer:
          'We have 9 years of professional handyman experience, including 8 years in Colorado before relocating to Ooltewah, TN.',
      },
      {
        question: 'What areas do you serve?',
        answer:
          'We primarily serve Ooltewah, Collegedale, Chattanooga, East Brainerd, Hixson, Signal Mountain, and Soddy-Daisy, all within Hamilton County, TN.',
      },
      {
        question: 'Do you offer free estimates?',
        answer:
          'Yes. Free estimates are given over the phone upon description of the work needing done. Just give us a call and tell us what you need.',
      },
    ],
  },
  {
    category: 'Service Questions',
    items: [
      {
        question: 'What services do you offer?',
        answer:
          'We specialize in drywall repair, interior and exterior painting, tile installation, light fixture installation, sink and toilet installation, flooring, and general home repairs.',
      },
      {
        question: 'Can you handle large projects?',
        answer:
          'We handle small to medium-sized projects. For major renovations or new construction, we can refer you to a trusted general contractor.',
      },
      {
        question: 'Do you perform exterior work?',
        answer:
          'Most exterior work is not performed. We do handle exterior painting and minor exterior repairs on a case-by-case basis. Call us to discuss your specific project.',
      },
      {
        question: 'Can you work on rental properties?',
        answer:
          'Yes. We work with homeowners for maintenance, repairs, and turnover projects on residential properties.',
      },
    ],
  },
  {
    category: 'Scheduling & Process',
    items: [
      {
        question: 'How do I request service?',
        answer:
          "Call or text us, or fill out the contact form on this website. We'll respond within one business day to discuss your project and schedule a visit.",
      },
      {
        question: 'How quickly can you schedule?',
        answer:
          'Most projects can be scheduled within one to two weeks. For urgent repairs, let us know and we will do our best to accommodate you.',
      },
      {
        question: 'What forms of payment do you accept?',
        answer:
          'We currently accept cash and check only. Payment is due upon project completion unless otherwise arranged.',
      },
      {
        question: 'Do you clean up after the job?',
        answer:
          "Yes. We take pride in leaving your home as clean as we found it. We'll remove debris and clean up the work area before we leave.",
      },
    ],
  },
  {
    category: 'Service Area Questions',
    items: [
      {
        question: 'Do you charge travel fees?',
        answer:
          'For most locations within Hamilton County, there is no travel fee. For some outlying areas, there may be a small surcharge. We will always be upfront about this.',
      },
      {
        question: 'Can you work in surrounding counties?',
        answer:
          'Our primary service area is Hamilton County. For projects just outside the county, contact us and we will let you know if we can help.',
      },
      {
        question: 'Do you serve residential properties only?',
        answer:
          'Yes. We serve residential homeowners only and do not take on commercial work.',
      },
    ],
  },
]

// Gallery page (/gallery). Photos live in public/images/gallery and are
// already resized, compressed and stripped of location data.
export const galleryGroups = [
  {
    id: 'bathrooms',
    title: 'Bathrooms and Showers',
    caption:
      'Tile showers, tub surrounds, vanities and bathroom lighting. Shower tile goes over proper waterproofing and prep so it holds up for years.',
    photos: [
      { src: '/images/gallery/master-bath-walk-in-shower-freestanding-tub.webp', width: 1600, height: 1200, alt: 'Walk-in glass shower with gray wall tile, a pebble tile floor and a freestanding soaking tub.' },
      { src: '/images/gallery/double-vanity-bathroom-light-fixtures.webp', width: 1200, height: 1600, alt: 'Double vanity with framed mirrors, new light fixtures and a herringbone tile backsplash.' },
      { src: '/images/gallery/walk-in-shower-glass-door-tile.webp', width: 1200, height: 1600, alt: 'Walk-in shower with a frameless glass door, large wall tile and a mosaic tile floor.' },
      { src: '/images/gallery/accessible-walk-in-shower-grab-bars.webp', width: 1200, height: 1600, alt: 'Curbless walk-in shower with grab bars, a handheld shower head and a pebble tile floor.' },
      { src: '/images/gallery/shower-remodel-marble-look-tile-sliding-door.webp', width: 1200, height: 1600, alt: 'Shower with marble-look wall tile, a recessed niche, a grab bar and a sliding glass door.' },
      { src: '/images/gallery/tub-surround-tile-patterned-floor-tile.webp', width: 1200, height: 1600, alt: 'Tub surround in large gray tile with a vertical accent strip and a patterned tile floor.' },
      { src: '/images/gallery/half-bath-penny-tile-accent-wall.webp', width: 1200, height: 1600, alt: 'Half bath with a penny tile accent wall, round mirror, new vanity and toilet.' },
      { src: '/images/gallery/bathroom-penny-tile-wall-vanity.webp', width: 1200, height: 1600, alt: 'Bathroom with a penny tile wall, dark wood vanity, light fixture and tile floor.' },
      { src: '/images/gallery/bathroom-vanity-installation-marble-top.webp', width: 1200, height: 1600, alt: 'New bathroom vanity with a marble-look top, faucet and framed mirror.' },
      { src: '/images/gallery/bathroom-vanity-barn-door-light-fixture.webp', width: 1200, height: 1600, alt: 'White vanity with barn-style doors, a medicine cabinet and a three-light fixture.' },
    ],
  },
  {
    id: 'kitchens',
    title: 'Kitchens and Backsplashes',
    caption:
      'Tile backsplashes, pendant and island lighting, and other updates that make a kitchen feel new.',
    photos: [
      { src: '/images/gallery/kitchen-glass-mosaic-backsplash-pendant-lights.webp', width: 1600, height: 1200, alt: 'Kitchen with a glass mosaic tile backsplash and four pendant lights over the island.' },
      { src: '/images/gallery/fish-scale-tile-kitchen-backsplash.webp', width: 1600, height: 1200, alt: 'Fish scale tile backsplash behind a black undermount sink and quartz counter.' },
      { src: '/images/gallery/kitchen-teal-cabinets-quartz-counters.webp', width: 1200, height: 1600, alt: 'Kitchen with teal cabinets, white quartz counters and a black range hood.' },
      { src: '/images/gallery/open-kitchen-range-hood-recessed-lights.webp', width: 1600, height: 1200, alt: 'Open kitchen with a black island range hood and recessed ceiling lights.' },
      { src: '/images/gallery/kitchen-subway-tile-backsplash-pendant-light.webp', width: 1600, height: 1200, alt: 'Kitchen with a white subway tile backsplash and a black pendant light over the sink.' },
      { src: '/images/gallery/kitchen-island-pendant-lights-open-living.webp', width: 1600, height: 1200, alt: 'Navy kitchen island with three pendant lights in an open living space.' },
      { src: '/images/gallery/galley-kitchen-backsplash-light-fixture.webp', width: 1200, height: 1600, alt: 'Galley kitchen with a gray subway tile backsplash and a black linear light fixture.' },
      { src: '/images/gallery/kitchen-patterned-tile-backsplash-island.webp', width: 1600, height: 1200, alt: 'Kitchen with a patterned tile backsplash, a large stone island and a drum pendant.' },
      { src: '/images/gallery/kitchen-island-two-pendant-lights.webp', width: 1600, height: 1200, alt: 'Kitchen island with two drum pendant lights and a patterned tile backsplash.' },
      { src: '/images/gallery/kitchen-island-cooktop-quartz-counter.webp', width: 1600, height: 1200, alt: 'Kitchen with gray cabinets, a cooktop island and a quartz counter with an undermount sink.' },
      { src: '/images/gallery/kitchen-quartz-island-subway-backsplash.webp', width: 1600, height: 1200, alt: 'Rounded quartz island with a gas cooktop and a white subway tile backsplash.' },
    ],
  },
  {
    id: 'fireplaces',
    title: 'Fireplaces and Stone Walls',
    caption:
      'Stacked stone, large-format tile and mantels that make the fireplace the center of the room.',
    photos: [
      { src: '/images/gallery/stacked-stone-fireplace-floating-hearth.webp', width: 1600, height: 1200, alt: 'Stacked stone fireplace wall with a floating black hearth.' },
      { src: '/images/gallery/two-sided-fireplace-tile-surround-mantel.webp', width: 1200, height: 1600, alt: 'Two-sided fireplace with a large tile surround and a white mantel.' },
      { src: '/images/gallery/see-through-fireplace-tile-surround.webp', width: 1200, height: 1600, alt: 'See-through fireplace wall finished in large-format tile.' },
      { src: '/images/gallery/fireplace-large-format-tile-mantel.webp', width: 1200, height: 1600, alt: 'Fireplace with large-format tile and a white mantel.' },
      { src: '/images/gallery/stacked-stone-fireplace-wall-tv-niche.webp', width: 1600, height: 1200, alt: 'Stacked stone fireplace wall with a TV niche and storage cubbies.' },
      { src: '/images/gallery/stacked-stone-media-wall-fireplace.webp', width: 1600, height: 1200, alt: 'Stacked stone media wall with a fireplace and wood cap.' },
      { src: '/images/gallery/stone-fireplace-shiplap-built-in-shelves.webp', width: 1200, height: 1600, alt: 'Two-story stone fireplace with shiplap, sconces and built-in shelves beside it.' },
      { src: '/images/gallery/stone-fireplace-shiplap-chimney-sconces.webp', width: 1200, height: 1600, alt: 'Stone fireplace with shiplap above and lighted sconces.' },
      { src: '/images/gallery/stacked-stone-fireplace-arched-shelves.webp', width: 1600, height: 1200, alt: 'Gray stacked stone fireplace with a wood mantel next to arched built-in shelves.' },
      { src: '/images/gallery/stone-fireplace-vaulted-living-room.webp', width: 1600, height: 1200, alt: 'Stacked stone fireplace column in a vaulted living room.' },
    ],
  },
  {
    id: 'builtins',
    title: 'Built-ins and Accent Walls',
    caption:
      'Custom shelving, wood plank accent walls and media walls built to fit the space you have.',
    photos: [
      { src: '/images/gallery/wood-plank-tv-wall-floating-cabinets.webp', width: 1600, height: 1200, alt: 'Stained wood plank TV wall with a floating shelf and gray floating cabinets.' },
      { src: '/images/gallery/wood-plank-accent-wall-media-cabinet.webp', width: 1200, height: 1600, alt: 'Wood plank accent wall with a media cabinet going in.' },
      { src: '/images/gallery/under-stair-built-in-shelves.webp', width: 1600, height: 1200, alt: 'Custom under-stair built-in shelves painted gray.' },
      { src: '/images/gallery/under-stair-shelving-in-progress.webp', width: 1200, height: 1600, alt: 'Under-stair shelves during the build.' },
    ],
  },
]

export const galleryFaq = [
  {
    question: 'What kind of work is shown in this gallery?',
    answer:
      'Tile showers and tub surrounds, bathroom vanities and lighting, kitchen backsplashes, stone and tile fireplace walls, and custom built-ins from years of work with a remodeling team. Today Ark Handyman focuses on repairs, smaller jobs and finishing touches, with the same attention to detail, for homeowners in Ooltewah and across Hamilton County, TN.',
  },
  {
    question: 'Do you tile showers and kitchen backsplashes?',
    answer:
      'Yes. Tile work includes bathroom floors and walls, shower surrounds and kitchen backsplashes, with waterproofing and prep done before any tile goes up. Ceramic, porcelain, stone, subway and mosaic tile are all fine.',
  },
  {
    question: 'Do I need to buy the tile before you come out?',
    answer:
      'Yes. Please have your tile bought and on site before the job starts so the work can begin right away.',
  },
  {
    question: 'Can you install new light fixtures and bathroom vanities?',
    answer:
      'Yes. That includes pendant lights, vanity lights, chandeliers, ceiling fans and recessed lights, plus bathroom sink and vanity installs and new faucets. Removing and hauling away the old fixture is included.',
  },
  {
    question: 'What areas do you serve?',
    answer:
      'Hamilton County, TN, including Ooltewah, Collegedale, East Brainerd, Hixson, Chattanooga, Signal Mountain and Soddy-Daisy. There is no travel fee in Ooltewah or Collegedale. Some outlying areas may have a small travel charge, and you will hear about it up front.',
  },
  {
    question: 'How do I get a price for my project?',
    answer: `Call ${siteConfig.phone} or send a message through the contact page and describe the work. Free estimates are given over the phone, and jobs start at $150.`,
  },
]
