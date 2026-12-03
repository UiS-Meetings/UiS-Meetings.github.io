// EDIT YOUR EVENTS HERE. Copy an event below to add another one.
// All entries in this starter are fictional examples; replace them with your own.
//
// Give every event a unique id (lowercase words separated by hyphens).
// Dates: YYYY-MM-DDTHH:MM:SS+01:00 (Norway winter) or +02:00 (Norway summer).
// Events move to Past events automatically after their end time.
// Links are optional: [] means no slides or recording yet.
// A speaker photo is optional: add photo: "assets/speakers/name.jpg",
// to an event. Leave out photo (or use "") to keep the text-only layout.
// An online meeting link is optional: add meetingLink: "https://your-meeting-url",
// to make the green LIVE NOW badge clickable while the event is running.

const events = [
  {
    id: "energy-transition",
    type: "Seminar",
    title: "Rethinking energy for a changing world",
    speaker: "Ingrid Solheim",
    affiliation: "Example speaker · Energy research",
    start: "2026-11-19T14:00:00+01:00",
    end: "2026-11-19T15:00:00+01:00",
    location: "Meeting room · Location to be confirmed",
    summary: "Exploring the possibilities, challenges, and choices shaping the energy transition.",
    abstract: "How do we build an energy system that is both sustainable and resilient? This example seminar explores the relationship between emerging technologies, society, and the choices we make today.\n\nThe talk is followed by an open discussion. No specialist background is needed.",
    links: []
  },
  {
    id: "responsible-ai",
    type: "Guest lecture",
    title: "Artificial intelligence, human responsibility",
    speaker: "Erik Lindberg",
    affiliation: "Example speaker · Computer science",
    start: "2026-11-26T13:15:00+01:00",
    end: "2026-11-26T14:15:00+01:00",
    location: "Meeting room · Location to be confirmed",
    summary: "A closer look at trust, transparency, and the people behind intelligent systems.",
    abstract: "As artificial intelligence becomes part of everyday life, what does responsible development look like in practice? This example lecture considers how researchers can make systems more transparent and how we can evaluate their impact.\n\nThere will be time for questions after the presentation.",
    links: []
  },
  {
    id: "ocean-observations",
    type: "Presentation",
    title: "What the ocean can tell us",
    speaker: "Sofia Berg",
    affiliation: "Example speaker · Marine science",
    start: "2026-12-03T14:00:00+01:00",
    end: "2026-12-03T15:00:00+01:00",
    location: "Meeting room · Location to be confirmed",
    summary: "New perspectives on marine ecosystems through data and observation.",
    abstract: "From coastal sensors to long-term observations, marine data offers a window into a changing environment. This example presentation introduces approaches for turning those observations into useful knowledge.\n\nThe session includes a short presentation and a discussion of ongoing research questions.",
    links: []
  },
  {
    id: "learning-together",
    type: "Seminar",
    title: "Learning together in a digital world",
    speaker: "Amalie Nilsen",
    affiliation: "Example speaker · Education",
    start: "2026-12-10T12:15:00+01:00",
    end: "2026-12-10T13:15:00+01:00",
    location: "Meeting room · Location to be confirmed",
    summary: "How collaboration and technology can support meaningful learning.",
    abstract: "What helps students learn together when their classroom extends beyond a physical room? This example seminar looks at collaborative learning, teaching practices, and the role of digital tools.\n\nStudents, researchers, and anyone interested in education are welcome to the discussion.",
    links: []
  },
  {
    id: "future-cities",
    type: "Guest lecture",
    title: "Designing cities for the next generation",
    speaker: "Daniel Holm",
    affiliation: "Example speaker · Urban studies",
    start: "2027-01-14T14:00:00+01:00",
    end: "2027-01-14T15:00:00+01:00",
    location: "Meeting room · Location to be confirmed",
    summary: "Rethinking the places we live, move, and meet.",
    abstract: "This example guest lecture explores how urban design can respond to changing needs. It considers public spaces, mobility, and the ways local communities can take part in shaping their surroundings.\n\nA question-and-answer session follows the talk.",
    links: []
  },
  {
    id: "open-research",
    type: "Seminar",
    title: "Open science, shared possibilities",
    speaker: "Nora Dahl",
    affiliation: "Example speaker · Research methods",
    start: "2026-10-29T14:00:00+01:00",
    end: "2026-10-29T15:00:00+01:00",
    location: "Meeting room · Location to be confirmed",
    summary: "Making research more accessible, reproducible, and collaborative.",
    abstract: "This example seminar introduced practical approaches to sharing research methods, data, and results. The discussion explored how openness supports collaboration across disciplines.\n\nThe linked handout is an example of how to attach materials to a past event.",
    links: [{ label: "Example handout", url: "materials/example-handout.txt" }]
  },
  {
    id: "materials-tomorrow",
    type: "Presentation",
    title: "Small materials. Big possibilities.",
    speaker: "Markus Vik",
    affiliation: "Example speaker · Materials science",
    start: "2026-10-15T13:15:00+02:00",
    end: "2026-10-15T14:15:00+02:00",
    location: "Meeting room · Location to be confirmed",
    summary: "An introduction to materials research at the smallest scales.",
    abstract: "This example presentation explored how the structure of materials influences their properties, and how small changes can open up new applications.\n\nPresentation materials have not been added for this example.",
    links: []
  },
  {
    id: "stories-place",
    type: "Guest lecture",
    title: "The stories that shape a place",
    speaker: "Elise Strand",
    affiliation: "Example speaker · Cultural studies",
    start: "2026-09-24T14:00:00+02:00",
    end: "2026-09-24T15:00:00+02:00",
    location: "Meeting room · Location to be confirmed",
    summary: "Exploring memory, identity, and the landscapes around us.",
    abstract: "How do shared stories shape our relationship with a place? This example lecture brought together perspectives from cultural history and the humanities to explore memory and belonging.",
    links: []
  },
  {
    id: "research-connections",
    type: "Seminar",
    title: "Finding connections across disciplines",
    speaker: "Anders Moen",
    affiliation: "Example speaker · Interdisciplinary research",
    start: "2025-12-04T14:00:00+01:00",
    end: "2025-12-04T15:00:00+01:00",
    location: "Meeting room · Location to be confirmed",
    summary: "What becomes possible when different research perspectives meet?",
    abstract: "This example seminar explored the opportunities and practical challenges of working across disciplines. Participants discussed how to develop a shared language and build collaborative research questions.",
    links: []
  }
];
