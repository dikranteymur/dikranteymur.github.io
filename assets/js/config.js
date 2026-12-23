/*
 * MDT Software Apps — site configuration.
 *
 * This is the one file to edit when a store listing goes live, an email changes
 * or a new app is added. The homepage cards, the release board, the support list,
 * the footer and the store buttons on every app's support page all read from here.
 *
 * Paths are relative to the site root (no leading slash), so the site works at
 * https://dikranteymur.github.io/ and when opened locally.
 *
 * Store status values:
 *   "available"   — the listing is live. `url` must be set and must have been opened
 *                   and checked. Only this status shows the official store badge.
 *   "coming-soon" — in development or review for that store. Shows "Coming soon".
 *   "unavailable" — not planned for that store right now. Shows "Not available yet".
 *
 * To add an app: copy one entry in `apps`, give it a new `slug`, add its icon to
 * assets/img/icons/, and create apps/<slug>/privacy.html, eula.html and support.html
 * (copy another app's pages as a starting point). Then add the three URLs to sitemap.xml.
 */
window.MDT_CONFIG = {
  brand: {
    name: "MDT Software Apps",
    developer: "Dikran Teymur",
    // Seller name shown on the App Store.
    legalName: "Muhammet Dikran Teymur",
    email: "mdtsoftware21@gmail.com",
    siteUrl: "https://dikranteymur.github.io/"
  },

  apps: [
    {
      slug: "finance-tracker",
      name: "Finance Tracker",
      storeName: "Finance: FinanceTracker",
      category: "Finance",
      platforms: "iPhone · iPad",
      description:
        "Log expenses, set a monthly budget for each category and see where your money goes in clear charts. Scan receipts with on-device text recognition and keep your records in sync across your devices.",
      icon: "assets/img/icons/finance-tracker.png",
      screenshots: [
        "assets/img/screens/finance-tracker-1.jpg",
        "assets/img/screens/finance-tracker-2.jpg",
        "assets/img/screens/finance-tracker-3.jpg"
      ],
      email: "financetracker.ask.me@gmail.com",
      stores: {
        appStore: { status: "available", url: "https://apps.apple.com/app/finance-financetracker/id6758254858", verified: "2026-10-12" },
        googlePlay: { status: "unavailable", url: "" }
      },
      pages: {
        privacy: "apps/finance-tracker/privacy.html",
        eula: "apps/finance-tracker/eula.html",
        support: "apps/finance-tracker/support.html"
      }
    },
    {
      slug: "professional-tuner",
      name: "Professional Tuner",
      storeName: "Professional Tuner",
      category: "Music",
      platforms: "iPhone · Apple Watch · Android",
      description:
        "A precise tuner built first for bağlama and Turkish folk instruments, with 37 ready-made tunings. It also tunes guitar, violin, oud, qanun and more. Pitch detection runs entirely on your device.",
      icon: "assets/img/icons/professional-tuner.png",
      // No phone screenshots in the project yet. Add paths here when they exist.
      screenshots: [],
      email: "mdteymur@gmail.com",
      stores: {
        appStore: { status: "available", url: "https://apps.apple.com/app/professional-tuner/id6803069238", verified: "2026-10-12" },
        googlePlay: { status: "available", url: "https://play.google.com/store/apps/details?id=com.mdteymur.protuner", verified: "2026-10-12" }
      },
      pages: {
        privacy: "apps/professional-tuner/privacy.html",
        eula: "apps/professional-tuner/eula.html",
        support: "apps/professional-tuner/support.html"
      }
    },
    {
      slug: "tilted-shelf",
      name: "Tilted Shelf",
      altName: "Eğik Raf",
      storeName: "Tilted Shelf",
      category: "Puzzle game",
      platforms: "iPhone · iPad · Android",
      description:
        "Tilt each shelf and slide every item onto its spot. Undo and restart are always free, hints show the next move when you're stuck, and boss shelves wait along the way.",
      icon: "assets/img/icons/tilted-shelf.png",
      screenshots: [
        "assets/img/screens/tilted-shelf-1.jpg",
        "assets/img/screens/tilted-shelf-2.jpg",
        "assets/img/screens/tilted-shelf-3.jpg"
      ],
      email: "mdtsoftware21@gmail.com",
      stores: {
        appStore: { status: "coming-soon", url: "" },
        googlePlay: { status: "available", url: "https://play.google.com/store/apps/details?id=com.mdteymur.tiltedshelf", verified: "2026-10-12" }
      },
      pages: {
        privacy: "apps/tilted-shelf/privacy.html",
        eula: "apps/tilted-shelf/eula.html",
        support: "apps/tilted-shelf/support.html"
      }
    },
    {
      slug: "penguin-slide",
      name: "Sliding Penguins",
      altName: "Penguen Sürüsü",
      storeName: "Sliding Penguins",
      category: "Puzzle game",
      platforms: "iPhone · Android",
      description:
        "One swipe moves every penguin on the ice. Guide the whole flock into their nests in the fewest moves across 120 puzzles in six frozen areas.",
      icon: "assets/img/icons/penguin-slide.png",
      screenshots: [
        "assets/img/screens/penguin-slide-1.jpg",
        "assets/img/screens/penguin-slide-2.jpg",
        "assets/img/screens/penguin-slide-3.jpg"
      ],
      email: "mdtsoftware21@gmail.com",
      stores: {
        appStore: { status: "coming-soon", url: "" },
        googlePlay: { status: "available", url: "https://play.google.com/store/apps/details?id=com.mdteymur.penguinslide", verified: "2026-11-04" }
      },
      pages: {
        privacy: "apps/penguin-slide/privacy.html",
        eula: "apps/penguin-slide/eula.html",
        support: "apps/penguin-slide/support.html"
      }
    },
    {
      slug: "makeblock",
      name: "MakeBlock",
      storeName: "MakeBlock",
      category: "Puzzle game",
      platforms: "iPhone · Android",
      description:
        "Drop colorful pieces into the jar and watch the balls roll. Five or more touching balls of the same color pop, chains build combos. Pop your way through five pastel levels.",
      icon: "assets/img/icons/makeblock.png",
      screenshots: [
        "assets/img/screens/makeblock-1.jpg",
        "assets/img/screens/makeblock-2.jpg",
        "assets/img/screens/makeblock-3.jpg"
      ],
      email: "mdtsoftware21@gmail.com",
      stores: {
        appStore: { status: "coming-soon", url: "" },
        googlePlay: { status: "coming-soon", url: "" }
      },
      pages: {
        privacy: "apps/makeblock/privacy.html",
        eula: "apps/makeblock/eula.html",
        support: "apps/makeblock/support.html"
      }
    },
    {
      slug: "screen-menu",
      name: "Screen Menu",
      storeName: "Screen Menu",
      category: "Business",
      platforms: "iPhone · iPad · Mac · Android · Fire TV",
      description:
        "A digital menu board for cafés and restaurants that works without internet. Design the menu on your phone, tablet or Mac and send it to a Fire TV or Android TV over your own Wi‑Fi.",
      icon: "assets/img/icons/screen-menu.png",
      // No screenshots in the project yet. Add paths here when they exist.
      screenshots: [],
      email: "mdtsoftware21@gmail.com",
      stores: {
        appStore: { status: "coming-soon", url: "" },
        googlePlay: { status: "coming-soon", url: "" }
      },
      pages: {
        privacy: "apps/screen-menu/privacy.html",
        eula: "apps/screen-menu/eula.html",
        support: "apps/screen-menu/support.html"
      }
    },
    {
      slug: "bomb-blocks",
      name: "Bomb Blocks",
      storeName: "Bomb Blocks",
      category: "Puzzle game",
      platforms: "iPhone · Android",
      description:
        "Drag pieces onto the board and clear rows and columns. Bombs, lightning and rainbow blocks set off chain reactions for big combos.",
      icon: "assets/img/icons/bomb-blocks.png",
      screenshots: [
        "assets/img/screens/bomb-blocks-1.jpg",
        "assets/img/screens/bomb-blocks-2.jpg",
        "assets/img/screens/bomb-blocks-3.jpg"
      ],
      email: "mdtsoftware21@gmail.com",
      stores: {
        appStore: { status: "available", url: "https://apps.apple.com/app/bomb-blocks-chain-blast/id6826554802", verified: "2026-11-12" },
        googlePlay: { status: "available", url: "https://play.google.com/store/apps/details?id=com.bombblocks.app", verified: "2026-11-04" }
      },
      pages: {
        privacy: "apps/bomb-blocks/privacy.html",
        eula: "apps/bomb-blocks/eula.html",
        support: "apps/bomb-blocks/support.html"
      }
    },
    {
      slug: "bullet-curve",
      name: "Bullet Curve",
      storeName: "Bullet Curve",
      category: "Arcade game",
      platforms: "iPhone · Android",
      description:
        "Touch to fire and bend the bullet around obstacles to hit the target in one shot. 100 sections, boss fights and a story to uncover.",
      icon: "assets/img/icons/bullet-curve.png",
      screenshots: [
        "assets/img/screens/bullet-curve-1.jpg",
        "assets/img/screens/bullet-curve-2.jpg",
        "assets/img/screens/bullet-curve-3.jpg"
      ],
      email: "mdtsoftware21@gmail.com",
      stores: {
        appStore: { status: "available", url: "https://apps.apple.com/app/bullet-curve-bend-the-shot/id6826900400", verified: "2026-11-12" },
        googlePlay: { status: "available", url: "https://play.google.com/store/apps/details?id=com.dikran.bulletcurve", verified: "2026-11-04" }
      },
      pages: {
        privacy: "apps/bullet-curve/privacy.html",
        eula: "apps/bullet-curve/eula.html",
        support: "apps/bullet-curve/support.html"
      }
    },
    {
      slug: "noir-rescue",
      name: "Noir Rescue",
      altName: "Noir Kurtuluş",
      storeName: "Noir Rescue: Shooter",
      category: "Action game",
      platforms: "iPhone · iPad",
      description:
        "A dark action game: 70 missions across ten towers, bullets that bend around corners, stealth in light and shadow, and a zombie night to survive. Not made for children.",
      icon: "assets/img/icons/noir-rescue.png",
      // Landscape screenshots are shown on apps/noir-rescue/index.html.
      screenshots: [],
      email: "mdtsoftware21@gmail.com",
      stores: {
        appStore: { status: "coming-soon", url: "" },
        googlePlay: { status: "unavailable", url: "" }
      },
      pages: {
        privacy: "apps/noir-rescue/privacy.html",
        eula: "apps/noir-rescue/eula.html",
        support: "apps/noir-rescue/support.html"
      }
    },
    {
      slug: "ogretmen-paneli",
      name: "Öğretmen Paneli",
      storeName: "Öğretmen Paneli",
      category: "Education",
      platforms: "iPhone · Android",
      description:
        "The digital assistant for private tutors. Manage students, parents, the lesson calendar, attendance, homework, payments and lesson packages from one app. Available in Turkish and six more languages.",
      icon: "assets/img/icons/ogretmen-paneli.png",
      screenshots: [
        "assets/img/screens/ogretmen-paneli-1.jpg",
        "assets/img/screens/ogretmen-paneli-2.jpg",
        "assets/img/screens/ogretmen-paneli-3.jpg"
      ],
      email: "mdtsoftware21@gmail.com",
      stores: {
        appStore: { status: "available", url: "https://apps.apple.com/tr/app/id6838086707", verified: "2026-12-02" },
        googlePlay: { status: "available", url: "https://play.google.com/store/apps/details?id=com.mdteymur.ogretmenpaneli", verified: "2026-12-02" }
      },
      pages: {
        privacy: "ogretmen-paneli/privacy.html",
        eula: "ogretmen-paneli/terms.html",
        support: "ogretmen-paneli/support.html"
      }
    },
    {
      slug: "safecircle",
      name: "SafeCircle: Family Care",
      storeName: "SafeCircle: Family Care",
      category: "Lifestyle",
      platforms: "iPhone · Apple Watch",
      description:
        "Keep your family circle connected. Share location with people you trust, get safe-zone and SOS alerts, and look after older relatives with Apple Watch health readings. Not an emergency service.",
      icon: "assets/img/icons/safecircle.png",
      screenshots: [],
      email: "mdtsoftware21@gmail.com",
      stores: {
        appStore: { status: "coming-soon", url: "" },
        googlePlay: { status: "unavailable", url: "" }
      },
      pages: {
        privacy: "apps/safecircle/privacy.html",
        eula: "apps/safecircle/terms.html",
        support: "apps/safecircle/support.html"
      }
    }
  ]
};
