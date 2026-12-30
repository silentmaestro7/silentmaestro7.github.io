// Everything on the site is edited here. Save this file and the page updates.
const SITE = {
  name: "silentMaestro",
  intro: "I'm a software engineer from Australia, living in New York, and I've been hooked on card games for about twenty years. Right now that means Riftbound: decks, combos and sleeper cards, tested at locals and on the sim.",

  // Social links. They show on the home page and as icons at the bottom of every page.
  // `icon` can be youtube, instagram, tiktok or x.
  links: [
    { label: "YouTube",   icon: "youtube",   url: "https://www.youtube.com/@silentMaestro7" },
    { label: "Instagram", icon: "instagram", url: "https://www.instagram.com/silentmaestro7/" },
    { label: "TikTok",    icon: "tiktok",    url: "https://www.tiktok.com/@silentmaestro77" },
    { label: "X",         icon: "x",         url: "https://x.com/silentmaestro7" }
  ],

  // The short section about your channel on the home page
  channel: {
    title: "Mostly on YouTube",
    text: "YouTube is my main home. I post longer deck guides, meta talk and openings there, along with Shorts. I'm still learning how to make good videos, and I love talking with the community, so leave a comment, tell me what to cover next, or reach out wherever suits you."
  },

  // The Decks page is grouped by set, then by what changed the meta (bans, big events).
  // Newest first. Give each stage a short id, then use it as `stage` on a deck or video.
  sets: [
    { name: "Radiance", released: "23 October 2026", stages: [
      { id: "rad-convergence", name: "Post Convergence Fest", from: "From 13 December 2026", note: "The big creature meta. Nasus was the most played legend at the North American Regional Championship, and Kennen won it." },
      { id: "rad-bans", name: "After the November bans", from: "From 23 November 2026", note: "Eight cards and two battlefields left the format, including Riven, Broken Blade and Zhonya's Hourglass." },
      { id: "rad-release", name: "Release", from: "From 23 October 2026", note: "First builds with the new cards, before the bans." }
    ] },
    { name: "Vendetta", released: "31 July 2026", stages: [
      { id: "ven", name: "Vendetta season", from: "From 31 July 2026", note: "" }
    ] }
  ],

  // Deck posts, newest first. The first one is also featured on the home page.
  // Each deck gets its own link, such as yoursite/#/decks/volibear-dragons
  // Card pictures come from the images folder: "Elder Dragon" uses images/elder-dragon.webp.
  // If a picture is missing, the card's name is shown instead.
  decks: [
    {
      name: "Volibear Dragons",
      stage: "rad-convergence",
      art: "images/volibear-art.webp",
      result: "Undefeated at locals, 29 December 2026",
      summary: "The plan is simple: play Elder Dragon, fast.",
      // The write-up. Each entry is a heading and one or more paragraphs.
      post: [
        { title: "Why this deck", text: [
          "The meta has shifted towards big chungus creatures. Nasus was the most played legend at Convergence Fest's Regional Championship, with 51 decks and 13.7% of the field, and LeBlanc lists stacked with seven, eight and nine drops have been picking up results too.",
          "Volibear loves that fight. Your legend ramps you into your own giants, and Elder Dragon doesn't care how big theirs are, because any damage you deal kills.",
          "It's working for me. I went undefeated with it at my locals: two Irelia, one Draven, and one game dropped all night, to an Irelia who had the nuts. It has been doing the same thing to Irelia on the sim."
        ] },
        { title: "The plan", text: ["Get to Elder Dragon as fast as you can. When you play him he deals 1 to an enemy unit at each location, and while he's out any damage you deal is enough to kill an enemy unit.", "Everything else is there to get you to him or keep you alive until he lands. Your legend does a lot of that work: every time you play a Mighty unit, Volibear can channel you an extra rune."] }
      ],
      video: "",   // paste the YouTube link here once it's posted
      hand: [
        { turn: "Turn 1", cards: ["Dragonsoul Sage", "Mobilize"], note: "Either one gets you ahead on runes" },
        { turn: "Turn 2", cards: ["Dune Drake", "Blazing Scorcher"], note: "Any five drop. It's Mighty, so Volibear channels a rune" },
        { turn: "Turn 3", cards: ["Seraphic Wyvern"], note: "Every channel now gives you one more" },
        { turn: "Turn 4", cards: ["Elder Dragon"], note: "Any damage you deal kills enemy units" }
      ],
      groups: [
        { title: "Legend and champion", cards: [[1, "Volibear, Relentless Storm"], [1, "Volibear, Furious"]] },
        { title: "Battlefields", wide: true, cards: [[1, "Dragon Roost"], [1, "Forgotten Monument"], [1, "Sunken Temple"]] },
        { title: "Ramp", cards: [[3, "Dragonsoul Sage"], [3, "Mobilize"], [3, "Herald of Scales"], [3, "Seraphic Wyvern"]] },
        { title: "Five drops", cards: [[3, "Blazing Scorcher"], [3, "Dune Drake"], [2, "Rengar, Trophy Hunter"]] },
        { title: "Top end", cards: [[2, "Direwing"], [3, "Gentle Gemdragon"], [2, "Kadregrin the Infernal"], [2, "Elder Dragon"]] },
        { title: "Support", cards: [[3, "Sky Splitter"], [2, "Bilgewater Tracker"], [2, "Punch First"], [2, "Show of Strength"], [1, "Avalanche"]] },
        { title: "Sideboard", cards: [[3, "Decree of Strength"], [2, "Avalanche"], [2, "Falling Star"], [2, "Repulse"], [1, "Punch First"]] }
      ],
      runes: "7 Body, 5 Fury",
      notes: [
        { title: "Against Irelia", text: "One swap: take out Avalanche, bring in the last Punch First." },
        { title: "Cards I want to test", text: "Minotaur Reckoner, Kinkou Initiate, and maybe red Mordekaiser." }
      ],
      // This is what the "Copy decklist" button copies
      copy: `Legend:
1 Volibear, Relentless Storm

Champion:
1 Volibear, Furious

MainDeck:
1 Avalanche
2 Bilgewater Tracker
3 Blazing Scorcher
2 Direwing
3 Dragonsoul Sage
3 Dune Drake
2 Elder Dragon
3 Gentle Gemdragon
3 Herald of Scales
2 Kadregrin the Infernal
3 Mobilize
2 Punch First
2 Rengar, Trophy Hunter
3 Seraphic Wyvern
2 Show of Strength
3 Sky Splitter

Battlefields:
1 Dragon Roost
1 Forgotten Monument
1 Sunken Temple

Runes:
7 Body Rune
5 Fury Rune

Sideboard:
2 Avalanche
3 Decree of Strength
2 Falling Star
1 Punch First
2 Repulse`
    },
    {
      name: "LeBlanc Deathknells",
      stage: "rad-convergence",
      art: "images/leblanc-art.webp",
      result: "Big creatures that pay you for dying",
      summary: "The other side of the big creature meta. Cheat giants into play, copy them, then cash them in.",
      post: [
        { title: "Why this deck", text: [
          "If you like what Volibear is doing, this is the same idea with a nastier streak. Fifteen of your units cost seven or more, but you don't always have to pay for them.",
          "Volibear wants his giants to stick around. LeBlanc is just as happy when they die."
        ] },
        { title: "The plan", text: [
          "Start small. Soaring Scout and Black Rose Dignitary channel a rune when they die, and Watchful Sentry draws a card. Trades you'd normally hate are fine here.",
          "Then land Karthus. He makes every Deathknell trigger an extra time, which turns your cheap units into real ramp and your big ones into a problem.",
          "Rift Herald is the payoff. When it dies you play a unit from your hand and ignore its Energy cost, or two units with Karthus out. Sacrifice lets you do that on your own terms, and draws two and channels a rune on top."
        ] },
        { title: "The copies", text: [
          "Shady Spectacles turns any small unit into a copy of your best one. Mirror Image and your legend make copies too, but those are Temporary, so they die at the start of your turn. With a Deathknell unit that's often exactly what you want.",
          "If you'd rather keep them, put them on the same battlefield as LeBlanc, Everywhere at Once. Your Temporary effects don't trigger there, so the copies stay."
        ] }
      ],
      video: "",
      handTitle: "How it comes together",
      hand: [
        { turn: "Set up", cards: ["Watchful Sentry", "Soaring Scout"], note: "Cheap units that replace themselves" },
        { turn: "Double up", cards: ["Karthus, Eternal"], note: "Every Deathknell triggers an extra time" },
        { turn: "Cheat", cards: ["Rift Herald", "Sacrifice"], note: "Kill your own Herald, play a giant without its Energy cost" },
        { turn: "Finish", cards: ["Mordekaiser, Dominating"], note: "Discard 1 to kill a unit or gear, again each time he attacks" }
      ],
      groups: [
        { title: "Legend and champion", cards: [[1, "LeBlanc, Deceiver"], [1, "LeBlanc, Everywhere at Once"]] },
        { title: "Battlefields", wide: true, cards: [[1, "Amateur Recital"], [1, "Dusk Rose Lab"], [1, "Windswept Hillock"]] },
        { title: "Early game", cards: [[3, "Soaring Scout"], [3, "Watchful Sentry"], [2, "Meticulous Restorationist"], [3, "Black Rose Dignitary"], [3, "Karthus, Eternal"]] },
        { title: "Giants", cards: [[3, "Sprite Queen"], [3, "Rift Herald"], [3, "Clocktower Guardian"], [3, "The Empyrean"], [3, "Mordekaiser, Dominating"]] },
        { title: "Tricks", cards: [[3, "Sacrifice"], [2, "Deathgrip"], [2, "Mirror Image"], [3, "Shady Spectacles"]] },
        { title: "Sideboard", cards: [[2, "Bellows Breath"], [2, "Decree of Unity"], [2, "Thousand-Tailed Watcher"], [1, "Salvage"], [1, "The Ruination"], [1, "Time Warp"], [1, "Unchecked Power"]] }
      ],
      runes: "5 Mind, 7 Order",
      copy: `Legend:
1 LeBlanc, Deceiver

Champion:
1 LeBlanc, Everywhere at Once

MainDeck:
3 Black Rose Dignitary
3 Clocktower Guardian
2 Deathgrip
3 Karthus, Eternal
2 Meticulous Restorationist
2 Mirror Image
3 Mordekaiser, Dominating
3 Rift Herald
3 Sacrifice
3 Shady Spectacles
3 Soaring Scout
3 Sprite Queen
3 The Empyrean
3 Watchful Sentry

Battlefields:
1 Amateur Recital
1 Dusk Rose Lab
1 Windswept Hillock

Runes:
5 Mind Rune
7 Order Rune

Sideboard:
2 Bellows Breath
2 Decree of Unity
1 Salvage
1 The Ruination
2 Thousand-Tailed Watcher
1 Time Warp
1 Unchecked Power`
    }
  ],

  videos: [
    { title: "Radiance Kha'Zix first decklist review", length: "6 min", url: "https://www.youtube.com/watch?v=gE30y-2iNTg", stage: "rad-release" },
    { title: "Radiance Riven post-ban decklist reviews", length: "12 min", url: "https://www.youtube.com/watch?v=f5DFPPoyVvs", stage: "rad-bans" },
    { title: "How to build Kha'Zix for Nexus Nights and Skirmishes (Vendetta)", length: "13 min", url: "https://www.youtube.com/watch?v=P9CVKdP02A8", stage: "ven" },
    { title: "Post Convergence Fest meta breakdown", length: "11 min", url: "https://www.youtube.com/watch?v=MBEk0LmIdQA", stage: "rad-convergence" },
    { title: "Opening Gift of the Rift", length: "14 min", url: "https://www.youtube.com/watch?v=MSSNXr3Ce7Q" }
  ],

  // Events, in the order you want them shown
  events: [
    {
      name: "The Chud Skirmish",
      when: "Date to be announced",
      where: "venue to be announced",
      text: "A Riftbound event I'm running myself. Format and sign-up details will go here first.",
      link: "", linkText: ""   // add a sign-up link and button text when it's ready
    },
    {
      name: "Convergence Fest",
      when: "11 to 13 December 2026",
      where: "Las Vegas Convention Center",
      text: "I made the trip out for the North American Regional Championship weekend. The video is on its way.",
      link: "https://www.youtube.com/watch?v=MBEk0LmIdQA", linkText: "Watch my meta breakdown from after the event"
    }
  ],

  about: {
    intro: "I'm a software engineer from Australia, living in New York, and I've been hooked on card games for about twenty years.",
    story: [
      { title: "Magic: The Gathering", when: "Since 2005", headline: "Called Eye of Ugin early", short: "Started with Ravnica: City of Guilds. My best wins came from the market, not the table.", text: [
        "I started in 2005 with Ravnica: City of Guilds, the set that introduced the shock lands. Magic was always more for fun than for trophies, and my best wins came from the market, not the table.",
        "My favourite was Eye of Ugin. I bought a copious amount of them before Battle for Zendikar brought the Eldrazi back, then watched the price skyrocket. Reading a card's future turned out to be as satisfying as playing it."
      ] },
      { title: "Hearthstone", when: "The first three seasons", headline: "Freeze Mage to the top", short: "Then Tempo Mage, and an instant concede to every Control Warrior. Too much armor.", text: [
        "I was a top player through the first three seasons, and I got there by spamming Freeze Mage. Stall, freeze the board, stay alive one more turn, then burn them out.",
        "When Goblins vs Gnomes landed I switched to Tempo Mage. It was a blast into almost everything except Control Warrior. There was simply too much armor to get through, so I'd see Garrosh and concede on the spot. Life's too short."
      ] },
      { title: "One Piece", when: "OP03", headline: "Top 16 on my third time playing", short: "A fully blinged out Katakuri, at a regional full of Whitebeard and Zoro.", text: [
        "I came for the anime and I stayed for Katakuri. I loved him as a character, so I fully blinged out the deck in alternate arts after playing the game exactly twice. My third time playing was a regional. I finished top 16.",
        "That was OP03, when Whitebeard and Zoro aggro were everywhere and completely oppressive. Every game was a resource puzzle: which hits to take on life, which cards to give up defending, and how to still have enough left to turn the corner. I got good at that puzzle, and it carried me to more top cuts, plenty of top 64 prizing and a few championship cards."
      ] },
      { title: "Riftbound", when: "Since Origins", headline: "There from day one", short: "Kha'Zix main. Locals, the sim, and any big event I can travel to.", text: [
        "I'm an ex-League player, so I was there on day one at the Origins Pre-Rift, and I haven't stopped since. These days I travel to the big events, test at my locals and on the sim, and share what I learn."
      ] }
    ],
    main: {
      title: "Why I main Kha'Zix",
      art: "images/khazix-art.webp",
      text: [
        "I loved playing him in League. You pick your moment, find someone standing on their own, and they're gone.",
        "Riftbound got that feeling right. Mutating Horror ambushes into a fight and hits harder when an enemy is alone. You earn XP by winning combats and holding ground, then choose how to evolve it: buff a unit, slip one back to base, or let Evolving Hunter take a bite out of something. You're always hunting, and it's extremely fun."
      ],
      cards: ["Kha'Zix, Voidreaver", "Kha'Zix, Mutating Horror", "Kha'Zix, Evolving Hunter"]
    },
    why: {
      title: "Why I love this hobby",
      text: [
        "Deck building is artistic expression. Two people can start from the same legend and end up somewhere completely different, and you can see a bit of each of them in the list.",
        "I love that you can bring your own flair and flavor to something this competitive, and still have it be a great way to spend a weekend. I want to help this community grow however I can, so if you see me at an event, come say hi."
      ]
    }
  },

  // Riot asks fan projects to show this. It appears once, at the bottom of the About page.
  notice: "silentMaestro was created under Riot Games' \"Legal Jibber Jabber\" policy using assets owned by Riot Games. Riot Games does not endorse or sponsor this project."
};
