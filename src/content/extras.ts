// The few small words on the site that aren't in the script: pointer labels, label strips
// and the handwritten note (made up by Claude, with the user's OK, 3 Nov 2026), and the
// button under each embed (the user's words). Change them freely. Everything else comes
// from the script.
//
// tests/content.check.mjs doesn't check this file against the script, on purpose.

export const extras = {
  // The button under every embed, linking to the original. Keyed by video ID where it differs.
  embedButton: {
    default: "Watch here", // the user's words (3 Nov 2026), was "Watch the original"
    "7C35Sxp9B3g": "Watch this to know more about me",
  } as Record<string, string>,

  // Pointer labels: thin lines from parts of an object to a few small words (design.md section 5)
  pointerLabels: {
    "camera-2017": ["Point", "Shoot", "Upload"],
  },

  // Label strips: a few typed words on a narrow strip of paper, slightly crooked, keyed by scene.
  // None right now: the user removed both (3 Nov 2026).
  labelStrips: {} as Record<string, string>,

  // A link shown with the user's words instead of the script's, keyed by the script's label.
  // Only that one link changes (the end's "YouTube – ..." link keeps its own words).
  linkLabels: {
  } as Record<string, string>,

  // A supertitle shown in the user's words instead of the script's, keyed by the script's line.
  lineOverrides: {
    "Oh hello, didn't see you there.": "Hello there. This is Selva!",
    "One life, tons of stories to tell.": "CSE undergrad IRL", // the user's words, 4 Nov 2026
    "Storyteller by heart.": "Storyteller at heart.", // the user's words, 4 Nov 2026 (still in the Heart face)
    "Ran socials and marketing for Homebrew.": "Running socials and marketing for Homebrew.", // the user's words, 4 Nov 2026 (still running it)
    "Ten months of socials for Bengaluru Systems. 120K+ impressions.": "Ten months of socials for Bengaluru Systems. 165K+ impressions.", // the user's numbers, 1 Dec 2026
  } as Record<string, string>,

  // A scene's stat in the user's numbers instead of the script's (what gets circled), keyed by the script's stat.
  statOverrides: {
    "120K+": "165K+", // the user's numbers, 1 Dec 2026
  } as Record<string, string>,

  // Cards whose caption always shows, not only on hover (the user's picks, 3 Nov 2026).
  shownCaptions: [
    "/media/photos/homebrew/church-street-2.jpg", // FOSS Talks 4.0
    "/media/photos/xeneva/booth-2.jpg", // Kailash Nadh
    "/media/photos/homebrew/marketing.jpg",
    "/media/photos/homebrew/poster.jpg",
    "/media/photos/homebrew/united-by-foss.jpg",
  ] as string[],

  // Note links shown instead as a button under the scene's cards, with the user's words
  // (keyed by href). The Shunya reel: the button sits under the video (3 Nov 2026).
  linkButtons: {
    "https://www.instagram.com/p/DOD8L9ykh-q": "Watch the reel here",
  } as Record<string, string>,

  // Note links shown as a sticker button on the note instead, with the user's words (keyed by href).
  noteButtons: {
    "https://www.instagram.com/do.bengaluru": "Check out the page!",
    "https://www.youtube.com/@thisisselva18": "Check out my channel", // in the camera note only; the end's link stays a link
  } as Record<string, string>,

  // Note paragraphs shown in the user's words instead of the script's, keyed by the script's paragraph.
  paragraphOverrides: {
    "My job was to figure out what Xeneva stands for, how it should talk, and how it should show up online. Basically, a brand voice and a promotional cadence, which took about two months to get right.":
      "My job was to figure out what Xeneva stands for, how it should talk, and how it should show up online. Basically, a brand voice and a promotional cadence, which took around a week to develop.",
    'I also designed their T-shirt. "the future is spatial." on the front, and Xeneva in Malayalam, Hindi, Bengali and Kannada on the back.':
      'I also designed their T-shirt. "the future is spatial." on the front, and Xeneva, with a quote that goes "Perception Redefined".',
    "do.bengaluru features builders and entrepreneurs from all over Bengaluru. People who've started something and want the world to know about it. We ran a series called P!TCH PLEASE, and at one point the page was reaching around 3K accounts.":
      "do.bengaluru features builders and entrepreneurs from all over Bengaluru. People who've started something and want the world to know about it. At one point the page was reaching around 3K accounts. I wanted to start an event-series called P!TCH PLEASE, but unfortunately, that never saw the light of day.",
    "This is the one I'm proudest of so far. A Homebrew x FOSS United reel, revealed in September 2026.":
      "This is the one I'm proudest of so far. A Homebrew x FOSS United advert, written, directed, edited and voiced by me, revealed in September 2026.",
    "From January to October, that came to 120K+ impressions and 1.2K+ followers across X and LinkedIn.":
      "From January to October, that came to 165K+ impressions and 1.3K+ followers across X and LinkedIn.", // the user's numbers, 1 Dec 2026
  } as Record<string, string>,

  // A sticker button under a scene part's notes (the user's words
  // and link, 3 Nov 2026). Keyed by scene id.
  partButtons: {
    "clubs-2025": { label: "All my work here!", href: "https://drive.google.com/drive/u/0/folders/1nAYMgnHxcpmMaMKoGDReWWyFz2xY3to-" },
  } as Record<string, { label: string; href: string }>,

  // Script paragraphs the user took off the site (the script keeps them).
  hiddenParagraphs: [
    "But out of all of them, Shunya is the one I still think about.",
    "And I didn't stop there. Chapter 2 came next, then Year One and Year Two.",
  ] as string[],

  // Extra supertitle lines under a scene's first one, in the user's words (not in the script).
  // `circle` is the bit circled in red crayon.
  extraLines: {
    "bengaluru-systems-2026": [{ text: "1.3K+ followers", circle: "1.3K+" }], // the user's numbers, 1 Dec 2026 (was 1.2K+)
    // In place of the big "3K" callout (the user's words).
    "do-bengaluru-2026": [{ text: "3K+ accounts", circle: "3K+" }],
  } as Record<string, { text: string; circle?: string }[]>,

  // The one handwritten marker note (design.md section 4: "the hand")
  markerNote: {
    head: "(yep, that kid)",
  },
} as const;
