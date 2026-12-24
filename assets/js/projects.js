// All portfolio content lives here. Add a project by adding an object to this list;
// the grid, the timeline and the detail viewer are all built from it.
// media: "name.webp" for a still, { src: "name.webp", clip: true } for an animated clip.
// Galleries always show clips before stills (site.js sorts them). client: true adds a "Freelance" label;
// clientAssets: true adds a note that the client supplied the (AI-generated) art.
// dateLabel: optional text shown instead of the date (date still sets the order).
// hidden: true keeps an entry here but leaves it off the site.
// play: { type: "game" | "video", src, w, h } lets the game or video run inside the gallery (w/h: its shape).
window.PROJECTS = [
  {
    slug: "singapore-odyssea",
    title: "Singapore Odyssea: Glass Rotunda Installation",
    short: "An interactive installation at the National Museum of Singapore. I programmed the companion creatures, one for each visitor, that follow them along the ramp.",
    category: "apps",
    kind: "Interactive Installation",
    engine: "Unreal Engine · C++ · Blueprints",
    date: "2024-08",
    featured: true,
    cover: "cover-nms.webp",
    coverLarge: "nms1.webp",
    preview: "nmsclip1.webp",
    tags: ["Unreal Engine", "C++", "Blueprints", "Pathfinding", "Game AI", "MQTT", "nDisplay", "Perforce"],
    links: [{ label: "View on CraveFX", url: "https://cravefx.com/portfolio/singapore-odyssea-a-journey-through-time/" }],
    body: [
      "An immersive installation for the Glass Rotunda and Globe Ramp at the National Museum of Singapore, built at CraveFX in Unreal Engine. Across its four episodes, each visitor gets their own companion creature, a familiar, that moves along the ramp with them.",
      "I worked on the familiars' behaviour: pathfinding to each visitor's live coordinates sent over MQTT, custom obstacle avoidance that replaced the old pathfinder in all the Blueprints, animation state control rigs and a skin manager.",
      "The installation runs on an nDisplay cluster, where each screen is its own node with its own copy of the world, and a familiar would stop at the edge of one screen. I fixed this with cluster events: the primary node receives the MQTT data and broadcasts each familiar's target to every node, so every familiar moves seamlessly across screens.",
      "I shipped the test builds for all four episodes (debug and stress-test indicators, field-of-view tuning, a moonwalking fix), the production build, and helped prepare the source handover."
    ],
    media: ["nms1.webp", "nms2.webp", "nms3.webp", "nms4.webp",
      { src: "nmsclip1.webp", clip: true }, { src: "nmsclip2.webp", clip: true }, { src: "nmsclip3.webp", clip: true }]
  },
  {
    slug: "13-malam",
    play: { type: "game", src: "https://itch.io/embed-upload/19944067?color=07080f", w: 1280, h: 720 },
    title: "13 Malam",
    short: "A PS1-style horror fishing game set in a Malaysian kampung, with local fish, local ghosts and multiple endings.",
    category: "games",
    kind: "Horror Fishing Game",
    engine: "Unity · C# · WebGL",
    date: "2026-10",
    cover: "cover-malam.webp",
    preview: "malamclip1.webp",
    tags: ["Unity", "C#", "WebGL", "Horror", "AI Navigation", "Day/Night Cycle", "Tripo", "Claude Code", "Codex", "ChatGPT"],
    links: [
      { label: "Play on itch.io", url: "https://amirulrsly.itch.io/13-malam" },
      { label: "Play guide", url: "https://amirulrsly.github.io/13-Malam-Guide/" }
    ],
    body: [
      "A horror fishing game set in Malaysia, with its own local fish and ghosts. I made a game like this back in elementary school in my exercise book, and wanted to see how the concept turns out for real.",
      "It was also an exercise in AI asset generation, using Tripo with ChatGPT helping on the prompts. The models looked decent, but their polycounts and triangles aren't game friendly, and asking the AI to lower the polycount made them look much worse because the base mesh was already rough. I found a sweet spot in the art style: in a PS1-style low-poly game, those defects add to the look.",
      "Mechanics include fishing, a day/night cycle, ghosts that stalk and navigate towards you, weather that affects the day, and multiple endings depending on how you play. It took me one week to build and polish it into a playable state, and I'm quite happy with how it turned out. Give it a try: the play guide link below helps with the playthrough."
    ],
    media: ["malam5.webp", "malam1.webp", "malam2.webp", "malam3.webp", "malam4.webp",
      { src: "malamclip1.webp", clip: true }, { src: "malamclip2.webp", clip: true }, { src: "malamclip3.webp", clip: true }, { src: "malamclip4.webp", clip: true }]
  },
  {
    slug: "keycombowombo",
    play: { type: "game", src: "https://itch.io/embed-upload/19545682?color=07080f" },
    title: "KeyComboWombo",
    short: "A roguelike typing game inspired by Slay the Spire: every attack, parry and combo is a word you type.",
    category: "games",
    kind: "Roguelike Typing Game",
    engine: "Unity · C# · WebGL",
    date: "2026-09",
    cover: "cover-kcw.webp",
    preview: "kcwclip3.webp",
    tags: ["Unity", "C#", "Roguelike", "Typing", "Claude Code", "ChatGPT", "AI-assisted Art", "WebGL"],
    links: [{ label: "Play on itch.io", url: "https://amirulrsly.itch.io/keycombowombo" }],
    body: [
      "A roguelike typing game inspired by Slay the Spire. I couldn't find a game that had really tried this mix, and I thought typing and roguelike progression could make a great core mechanic together.",
      "I designed the game and its systems, then built it with Claude Code as my coding partner, play-testing and tuning each mechanic as it went in. The art was generated with ChatGPT, and the sound effects and music are royalty-free tracks from Pixabay. It turned out to be a very enjoyable game, especially for people who love typing on a keyboard.",
      "The main feedback from players: they focus on the bottom half of the screen, where the words to type are, and miss the sprites, the effects and the HP bars. That is the next thing I want to solve."
    ],
    media: ["kcw1.webp", "kcw2.webp", "kcw3.webp", "kcw4.webp", "kcw5.webp",
      { src: "kcwclip3.webp", clip: true }, { src: "kcwclip4.webp", clip: true }, { src: "kcwclip5.webp", clip: true },
      { src: "kcwclip1.webp", clip: true }, { src: "kcwclip2.webp", clip: true }, { src: "kcwclip6.webp", clip: true }]
  },
  {
    slug: "kanamoji",
    title: "Kanamoji: Final Year Project",
    short: "A turn-based battle game where you learn Japanese kana by racing an AI to answer quiz questions.",
    category: "games",
    kind: "Educational Game",
    engine: "Unity · C#",
    date: "2023-06",
    cover: "cover-fyp.webp",
    preview: "fypgif2.webp",
    tags: ["Unity", "C#", "Finite State Machine", "Fuzzy Logic", "2D Art"],
    links: [{ label: "Play the demo on itch.io", url: "https://amirulrsly.itch.io/amirulrsly-fyp-demo" },
      { label: "View sample code on GitHub", url: "https://github.com/AmirulRsly/kanamoji-scripts" }],
    body: [
      "My degree final year project, titled “Intelligent Enemy in Turn-Based Battle System to Learn Kanamoji”. It is an educational game about learning the Japanese alphabet, built around a mechanic I designed: a turn-based combat system fused with a quiz game, so every attack is a question.",
      "I built the enemy AI with a finite state machine and fuzzy logic. The AI learns Kanamoji alongside the player and competes with them on who can answer correctly and fastest.",
      "The characters were supposed to be 2D-rigged with skeletal animations, which is what my 2D Skeleton Rigging Test was for. With limited time, I had to use the sprites I drew for Covid Busters instead.",
      "The project was still in development when I wrote this, but a playable demo is available on itch.io."
    ],
    media: ["fyp1.webp", "fyp2.webp", "fyp3.webp", "fyp4.webp", "fyp5.webp", "fyp6.webp", "fyp7.webp", "fyp8.webp",
      { src: "fypgif2.webp", clip: true }, { src: "fypgif1.webp", clip: true }, { src: "fypgif3.webp", clip: true },
      { src: "fypgif4.webp", clip: true }, { src: "fypgif5.webp", clip: true }]
  },
  {
    slug: "rhythm-hero",
    play: { type: "game", src: "https://itch.io/embed-upload/13486171?color=07080f" },
    title: "Rhythm Hero",
    short: "A rhythm game: hit the right button as each monster arrives, in time with the music.",
    category: "games",
    kind: "Rhythm Game",
    engine: "Unity · C#",
    date: "2023-02",
    cover: "cover-rhythm.webp",
    preview: "rhygif2.webp",
    tags: ["Unity", "C#", "Spawner Systems", "2D Art", "Story Art"],
    links: [{ label: "Play on itch.io", url: "https://amirulrsly.itch.io/rhythm-hero" }],
    body: [
      "My second Unity project, a rhythm game set to music from Undertale. The player presses the button matching each approaching monster, on the beat.",
      "The hardest part was keeping the spawns in sync with the music. I solved it by splitting the song into waves of pre-arranged monster groups that follow its rhythm, then spawning each wave as the previous one finished, until the song ends.",
      "I designed and drew the player character, the monsters and the story art in Clip Studio Paint."
    ],
    media: ["rhythm1.webp", "rhythm2.webp", "rhythm3.webp", "rhythm4.webp", "rhythm5.webp", "rhythm6.webp",
      { src: "rhygif2.webp", clip: true }, { src: "rhygif3.webp", clip: true }, { src: "rhygif4.webp", clip: true }, { src: "rhygif1.webp", clip: true }]
  },
  {
    slug: "covid-busters",
    title: "Covid Busters",
    short: "My first Unity game: a turn-based battler with hand-drawn, frame-by-frame animated heroes.",
    category: "games",
    kind: "Turn-Based Combat Game",
    engine: "Unity · C#",
    date: "2022-06",
    cover: "cover-covid.webp",
    preview: "covgif2.webp",
    tags: ["Unity", "C#", "Coroutines", "Singletons", "Frame-by-frame Animation"],
    links: [{ label: "Play on itch.io", url: "https://amirulrsly.itch.io/covid-busters" }],
    body: [
      "My first Unity project, built with what I learned from a Udemy Unity programming course and YouTube tutorials. After a month of development, the turn-based combat system worked as intended.",
      "It taught me how useful the singleton pattern is, and how to use coroutines with IEnumerators to sequence turns and animations.",
      "I designed and drew the player characters and monsters in Clip Studio Paint, and animated both heroes' attacks frame by frame."
    ],
    media: ["covid1.webp", "covid2.webp", "covid3.webp", "covid4.webp", "covid5.webp", "covid6.webp",
      { src: "covgif2.webp", clip: true }, { src: "covgif3.webp", clip: true }, { src: "covgif4.webp", clip: true },
      { src: "covgif5.webp", clip: true }, { src: "covgif6.webp", clip: true }, { src: "covgif1.webp", clip: true }]
  },
  {
    slug: "2d-skeleton-rigging",
    title: "2D Skeleton Rigging Test",
    short: "One of my characters rigged with Unity's built-in 2D bones, weights and IK, to see how it compares with Spine Pro.",
    category: "art",
    kind: "2D Rigging & Animation",
    engine: "Unity · Clip Studio Paint · 2D Animation",
    date: "2023-06",
    cover: "cover-rig.webp",
    preview: "rigclip0.webp",
    tags: ["Unity", "2D Animation", "Skeletal Rigging", "Inverse Kinematics", "Weight Painting", "Clip Studio Paint"],
    links: [{ label: "View on itch.io", url: "https://amirulrsly.itch.io/2d-skeleton-rigging-animation-test" }],
    body: [
      "A 2D skeleton rigging test on one of my own drawings, the player character, to see whether Unity's built-in 2D rigging is on par with Spine Pro by Esoteric Software.",
      "I made it for Kanamoji, my final year project: its characters were supposed to be 2D-rigged with skeletal animations. With limited time, I had to use my Covid Busters sprites in the game instead.",
      "I split the character into separate parts, added bones to the limbs and everything else I wanted to move, then weight-painted every part so it deforms nicely in motion. For better results I also added inverse kinematics to the limbs. The result came out better than expected.",
      "Unity is still missing one important feature for 2D rigging: mesh deformation, the technique that makes 2D art move as if it were 3D. My conclusion: Unity's built-in rigging is good enough for simple 2D animation, but Spine Pro takes the crown for polished results, at a much higher price."
    ],
    media: ["rig1.webp", "rig2.webp",
      { src: "rigclip0.webp", clip: true }, { src: "rigclip1.webp", clip: true }, { src: "rigclip2.webp", clip: true }, { src: "rigclip3.webp", clip: true }]
  },
  {
    slug: "waterb-boat-app",
    title: "Singapore River Cruise by WaterB: Boat Display App",
    short: "The app on the TVs of the Singapore River Cruise by WaterB boats: a live map of the ride, fed by GPS, shared with every boat and passenger.",
    category: "apps",
    kind: "Kiosk App",
    engine: "Unity · C# · Socket.IO",
    date: "2024-03",
    cover: "cover-wbboat.webp",
    preview: "wbboatclip1.webp",
    tags: ["Unity", "C#", "Socket.IO", "Real-time Multiplayer Sync", "GPS", "Python", "macOS", "Android", "Stream Deck", "Git"],
    links: [],
    body: [
      "The display app on the TVs of the Singapore River Cruise by WaterB boats, built at CraveFX. I'm the developer responsible for it and for its passenger web app, from new features to the builds that go on the boats; a teammate handles the backend.",
      "It works like a multiplayer map: each boat signs in with its own account (the backend is a teammate's), and using its API I set up Socket.IO so every boat shares its live GPS position. Each boat's display shows all the other boats moving on the river, and the same map carries over to the passengers' phones. Passengers scan its QR code to open the web app. I built the QR code generator, a Tour Guide Mode (unlocked with five taps on the QR code), the video and music playback, and Stream Deck and keyboard shortcuts for the crew, and I ship the builds, first for Android and now for macOS.",
      "The boats used to zigzag and drift off the river, so I wrote river snapping that clamps the raw GPS point onto the river, compared ride data from phones and GPS receivers, and picked a sub-metre GNSS receiver that fixed the zigzag. I also wrote a Python bridge that reads the serial GPS, sends it over a socket, and reconnects by itself when the GPS drops.",
      "For the Mac kiosks I stress-tested a Mac mini for heat, added a docked mode and video failsafes, and made the river masking, three water shaders, generated Stream Deck profiles and a documented setup bundle."
    ],
    media: ["wbboat1.webp", "wbboat2.webp",
      { src: "wbboatclip1.webp", clip: true }, { src: "wbboatclip2.webp", clip: true }]
  },
  {
    slug: "waterb-web-app",
    title: "Singapore River Cruise by WaterB: Passenger Web App",
    short: "The phone app passengers open from the boat's QR code, built from scratch: a live map of the ride kept in sync with the boat's GPS, plus landmarks, bookmarks and sharing.",
    category: "apps",
    kind: "Web App",
    engine: "JavaScript · HTML5 · three.js · PlayCanvas",
    date: "2024-03",
    cover: "cover-wbweb.webp",
    preview: "wbwebclip1.webp",
    tags: ["PlayCanvas", "three.js", "JavaScript", "HTML5", "Socket.IO", "Agentic Development", "Mobile Web", "UI"],
    links: [],
    body: [
      "The passenger web app for the Singapore River Cruise by WaterB boats, built at CraveFX. I'm the developer responsible for it, alongside the boat display app. Passengers open it by scanning the QR code on the boat's display, which signs them in with a token.",
      "I built it from scratch in PlayCanvas, working from the wireframes: a live map of the ride with the boat and its trail, camera pan and follow, points of interest with their stories, bookmarks for saved locations, screenshots and share-your-ride, all with a UI that adapts to any phone.",
      "The trickiest part was linking it to the boats. Each boat signs in with its own account through the backend API, and I used that API with Socket.IO to share every boat's live GPS position across all the boat logins. Like a multiplayer map, passengers see the other boats moving on the river too, at the same precise spots as on the Unity displays on the boats' TVs.",
      "Later I converted the app to HTML5 and three.js using agentic development, removing the PlayCanvas dependency."
    ],
    media: ["wbweb1.webp", "wbweb2.webp", "wbweb3.webp", "wbweb4.webp", "wbweb5.webp", "wbweb6.webp",
      { src: "wbwebclip1.webp", clip: true }, { src: "wbwebclip2.webp", clip: true }, { src: "wbwebclip3.webp", clip: true }, { src: "wbwebclip4.webp", clip: true }]
  },
  {
    slug: "sen",
    title: "Sen",
    short: "A demo e-wallet with play money: a customer app in React, a staff office in Vue, and one ASP.NET Core API with books that always add up.",
    category: "apps",
    kind: "Web App",
    engine: "React 19 · Vue 3 · TypeScript · ASP.NET Core · SQL Server",
    date: "2026-12",
    cover: "cover-sen.webp",
    tags: ["React", "Vue", "TypeScript", "ASP.NET Core", "C#", "SQL Server", "Entity Framework Core", "SignalR", "REST API", "OpenAPI", "TanStack Query", "Pinia", "Fintech", "xUnit", "Agentic Development"],
    links: [],
    body: [
      "A personal project built with agentic development. Customers pay each other, split bills and save in pots. Staff check payments that look suspicious, pause wallets and look after the books. Both sides update live.",
      "Every movement is written twice, once where the money leaves and once where it arrives, and old entries can't be changed. The office adds everything up again and shows that nothing is missing.",
      "The tests cover what goes wrong with money: a crowd paying each other at the same moment, a connection that breaks in the middle of a payment, and one person trying to approve a large payment alone.",
      "The TypeScript types for both apps are made from the API's own description, so a change on the server shows up as an error in the code that uses it. All money is pretend."
    ],
    media: ["sen1.webp", "sen2.webp", "sen3.webp", "sen4.webp"]
  },
  {
    slug: "rubberband",
    title: "Rubberband",
    short: "An interactive page that shows how online games hide lag: your screen and the server side by side, with every trick on a switch.",
    category: "apps",
    kind: "Web Demo",
    engine: "TypeScript · HTML5",
    date: "2026-12",
    cover: "cover-rubberband.webp",
    tags: ["TypeScript", "Netcode", "Client-side Prediction", "Lag Compensation", "Interpolation", "Canvas 2D", "Agentic Development"],
    links: [{ label: "Open Rubberband", url: "https://rubberband-amber.vercel.app" }],
    body: [
      "A personal project built with agentic development. It runs a small two-player shooter twice, once as your screen and once as the server, and draws red rubber bands between where things look and where they really are.",
      "Six short lessons turn on one trick at a time: prediction, reconciliation, interpolation and lag compensation, ending with a bad Wi-Fi connection. Ping, jitter, packet loss and the server's update rate are sliders, so you can see when each trick stops being enough.",
      "The server, the connection and the player's screen are plain TypeScript with no game or network library. The simulation is separate from the drawing, so its tests can run whole matches over a bad connection."
    ],
    media: ["rubberband1.webp", "rubberband2.webp", "rubberband3.webp"]
  },
  {
    slug: "hurtbox",
    title: "Hurtbox",
    short: "A browser tool for drawing hit and hurt boxes on fighting game sprites, with an importer that brings the move into Unity.",
    category: "apps",
    kind: "Game Dev Tool",
    engine: "Vue 3 · TypeScript · Unity · C#",
    date: "2026-12",
    cover: "cover-hurtbox.webp",
    tags: ["Vue", "Pinia", "TypeScript", "SVG", "Unity", "C#", "Editor Tools", "Agentic Development"],
    links: [{ label: "Open Hurtbox", url: "https://hurtbox.vercel.app" }],
    body: [
      "A personal project built with agentic development. You open a sprite sheet, draw the boxes on each frame and set how long it stays on screen. The tool counts the startup, active and recovery frames for you.",
      "Everything can be undone, work is saved in the browser as you go, and the pictures never leave your computer.",
      "A saved move is one file. A custom importer in Unity turns it into sprites, an animation clip and the move's boxes, and a small C# component finds the hits. The sample is the brawler attack I animated for Covid Busters."
    ],
    media: ["hurtbox1.webp", "hurtbox2.webp"]
  },
  {
    slug: "shade-card",
    title: "Shade Card",
    short: "Eight game shaders shown like paint samples. Turn the knobs, edit the GLSL while it runs, and save the result for Unity.",
    category: "apps",
    kind: "Web Demo",
    engine: "TypeScript · HTML5",
    date: "2026-12",
    cover: "cover-shade.webp",
    tags: ["WebGL 2", "GLSL", "HLSL", "Shaders", "Ray Marching", "TypeScript", "Unity", "Agentic Development"],
    links: [{ label: "Open Shade Card", url: "https://shade-card.vercel.app" }],
    body: [
      "A personal project built with agentic development: dissolve, toon, water, shield, fire, hologram, outline and an old TV, each with its code next to it.",
      "The sliders come from comments in the shader code, so adding a line adds a slider. Mistakes are marked on their line, and the last working picture stays while you fix them.",
      "It uses WebGL 2 without a graphics library. \"Save for Unity\" turns the GLSL into a Unity shader. All eight were rendered in Unity 6 and compared with the browser's pictures."
    ],
    media: ["shade1.webp", "shade2.webp", "shade3.webp", "shade4.webp"]
  },
  {
    slug: "keystall",
    title: "Keystall",
    short: "A demo shop for game keys in ASP.NET Core and SQL Server, with a basket, checkout, orders, refunds and a staff area.",
    category: "apps",
    kind: "Web App",
    engine: "ASP.NET Core · C# · SQL Server",
    date: "2026-12",
    cover: "cover-keystall.webp",
    tags: ["ASP.NET Core MVC", "C#", "SQL Server", "Entity Framework Core", "jQuery", "E-commerce", "xUnit", "Agentic Development"],
    links: [],
    body: [
      "A personal project built with agentic development. Customers search for games, fill a basket, check out and get their keys straight away. Staff manage games, keys and orders, and see sales reports.",
      "The hard part of a key shop is never selling the same key twice. Keys are reserved with row locks in SQL Server, and the tests send crowds of buyers at the last copies at the same moment to prove it.",
      "It's a demo: apart from three of my own, the games are made up, and no real payments are taken."
    ],
    media: ["keystall1.webp", "keystall2.webp", "keystall3.webp"]
  },
  {
    slug: "kana-michi",
    title: "Kana Michi",
    short: "A Next.js site in English and Japanese for learning kana and first JLPT N5 words, with a quiz that brings back what you missed.",
    category: "apps",
    kind: "Web App",
    engine: "Next.js · React 19 · TypeScript",
    date: "2026-12",
    cover: "cover-kana.webp",
    tags: ["Next.js", "React", "TypeScript", "Server Components", "REST API", "Localisation", "SEO", "Vercel", "Agentic Development"],
    links: [{ label: "Open Kana Michi", url: "https://kana-michi-ebon.vercel.app" }],
    body: [
      "I'm learning Japanese for the JLPT N5, so I built a study site for it using agentic development. \"Kana Michi\" means \"kana path\".",
      "Each kana and word has its own page with audio, 240 pages in all across English and Japanese. Next.js makes them at build time, so they're ready to serve and easy for search engines to read.",
      "Visitors are sent to English or Japanese based on their browser's language, and can switch on any page. Only the interactive parts, such as the quiz, run their own code in the browser.",
      "The quiz gets its questions from an API route, mixes in the ones you missed before, and saves your progress in the browser."
    ],
    media: ["kana1.webp", "kana2.webp", "kana3.webp", "kana4.webp", "kana5.webp"]
  },
  {
    slug: "minigame-playtest",
    title: "Minigame Playtest App",
    short: "My own React and TypeScript app for playtesting Unity WebGL minigames at phone, tablet and desktop sizes.",
    category: "apps",
    kind: "Web App",
    engine: "React 19 · TypeScript · Vite",
    date: "2026-12",
    dateLabel: "2024, rebuilt Dec 2026",
    cover: "cover-playtest-quiz.webp",
    tags: ["React", "TypeScript", "Vite", "Unity WebGL", "react-unity-webgl", "Agentic Development", "Developer Tool"],
    links: [],
    body: [
      "My freelance minigames are played inside a client's React app, on mobile and web. This is my own React and TypeScript app that recreates that setup, so I can see how a game fits and plays inside a host app.",
      "I pick a game from the library and play it in a small phone, phone, tablet or desktop frame, in portrait or landscape. Each frame keeps the device's real resolution and scales down to fit the window.",
      "For local Unity builds, React and the game talk both ways: an event log shows what the game reports, such as the score or game over, and a form sends data into the game, the way a host app passes in a level or a question set.",
      "Playtest notes are tagged as a bug, feel or idea, stamped with the device and the time into the session, saved per game in the browser, and can be exported as Markdown. The first version dates back to 2024; in December 2026 I rebuilt it from scratch on React 19 using agentic development."
    ],
    media: ["playtest-quiz.webp", "playtest-run.webp", "playtest-rhythm.webp"]
  },
  {
    slug: "kebaya-quest",
    title: "Kebaya Quest",
    short: "A web game about the kebaya for the National Heritage Board: I built the kebaya showcase, the screenshot feature and the embroidery minigame.",
    category: "games",
    kind: "Web Game",
    engine: "PlayCanvas · JavaScript",
    date: "2024-07",
    cover: "cover-keb.webp",
    preview: "kebclip1.webp",
    tags: ["PlayCanvas", "JavaScript", "Minigames", "UI", "Animation"],
    links: [{ label: "Play Kebaya Quest", url: "https://nhb-kebayaquest.com/" }, { label: "View on CraveFX", url: "https://cravefx.com/portfolio/kebaya-quest-a-thread-through-tradition/" }],
    body: [
      "Kebaya Quest: A Thread through Tradition is a web game for Singapore's National Heritage Board, built at CraveFX. Players explore a town, meet characters and learn about the kebaya through minigames.",
      "My main parts were the kebaya showcase page, the screenshot feature and the embroidery stitching minigame. I also worked on the UI layering for the first minigame, the kebaya reveal animations and the retry feature, and fixed a screenshot asset and a reveal bug.",
      "For a follow-up tender, I wrote the advanced interactive section of the proposal, covering touchpoints, user flow, tech stack, platform, hosting, DevOps and security."
    ],
    media: ["keb1.webp", "keb2.webp", "keb3.webp", "keb4.webp", "keb5.webp", "keb6.webp",
      { src: "kebclip1.webp", clip: true }, { src: "kebclip2.webp", clip: true }]
  },
  {
    slug: "unreleased-action-game",
    title: "Unreleased 3D Action Game",
    short: "Unreleased. Details after launch.",
    category: "games",
    kind: "3D Action Game",
    engine: "Unity · C# · WebGPU · Android",
    date: "2026-05",
    confidential: true,
    cover: "cover-confidential-1.webp",
    tags: ["Unity", "C#", "Confidential"],
    links: [],
    body: [
      "This project hasn't been released yet, so it's kept confidential for now. Screenshots and details will be added after launch."
    ],
    media: ["confidential-1.webp"]
  },
  {
    slug: "unreleased-card-game",
    title: "Unreleased Card Game",
    short: "Unreleased. Details after launch.",
    category: "games",
    kind: "Card Game",
    engine: "PlayCanvas · JavaScript · three.js",
    date: "2025-07",
    confidential: true,
    cover: "cover-confidential-2.webp",
    tags: ["PlayCanvas", "three.js", "JavaScript", "Agentic Development", "Confidential"],
    links: [],
    body: [
      "This project hasn't been released yet, so it's kept confidential for now. Screenshots and details will be added after launch.",
      "I built the gameplay front end and an AR card-info map for Android and iOS, and later converted the game to HTML5 and three.js using agentic development, removing the PlayCanvas dependency."
    ],
    media: ["confidential-2.webp"]
  },
  {
    slug: "jump-game",
    play: { type: "game", src: "https://itch.io/embed-upload/16752877?color=07080f", w: 720, h: 1280 },
    title: "Blizzard Jump",
    short: "A Doodle Jump style climber for a client, steered by tilting your phone.",
    category: "games",
    kind: "Mobile Minigame",
    engine: "Unity · C# · WebGL",
    date: "2026-02",
    client: true,
    clientAssets: true,
    cover: "cover-jg.webp",
    preview: "jgclip1.webp",
    tags: ["Unity", "C#", "WebGL", "Gyroscope Controls", "Freelance"],
    links: [{ label: "Play on itch.io", url: "https://amirulrsly.itch.io/blizzard-jump" }],
    body: [
      "A take on Doodle Jump without the shooting or the enemies, built for a client.",
      "It's built in Unity WebGL to be played inside the client's React app, on both mobile and web. To playtest it the way players would, I made my own React app that loads the game, so I could try it on phone and desktop before handing it over.",
      "The game itself was simple to make. The real challenge was tuning the gyroscope that steers the player left and right: finding the sweet spot took a lot of playtesting. It was my first project with gyro controls."
    ],
    media: ["jg1.webp", "jg2.webp", "jg3.webp", "jg4.webp",
      { src: "jgclip1.webp", clip: true }, { src: "jgclip2.webp", clip: true }]
  },
  {
    slug: "endless-runner",
    play: { type: "game", src: "https://itch.io/embed-upload/19058869?color=07080f", w: 1080, h: 1920 },
    title: "Endless Runner",
    short: "A Subway Surfers style runner for a client, with the curved-world shader that makes the track bend.",
    category: "games",
    kind: "Mobile Runner",
    engine: "Unity · C# · WebGL",
    date: "2026-01",
    client: true,
    clientAssets: true,
    cover: "cover-er.webp",
    preview: "erclip2.webp",
    tags: ["Unity", "C#", "WebGL", "Shaders", "Procedural Generation", "Freelance"],
    links: [{ label: "Play on itch.io", url: "https://amirulrsly.itch.io/endlessrunner" }],
    body: [
      "My attempt at a Subway Surfers style runner, built for a client.",
      "It's built in Unity WebGL to be played inside the client's React app, on both mobile and web. To playtest it the way players would, I made my own React app that loads the game, so I could try it on phone and desktop before handing it over.",
      "I found out that the way Subway Surfers' world sways left, right, up and down doesn't come from where the objects are placed: it is a shader. Following a YouTube tutorial, I recreated that curved-world shader and built it into this game."
    ],
    media: ["er1.webp", "er2.webp", "er3.webp",
      { src: "erclip2.webp", clip: true }, { src: "erclip3.webp", clip: true }]
  },
  {
    slug: "rhythm-game",
    play: { type: "game", src: "https://itch.io/embed-upload/20458345?color=07080f", w: 720, h: 1280 },
    title: "Rhythm Game",
    short: "A Piano Tiles style rhythm game for a client, with songs and tile maps fetched from the server at runtime.",
    category: "games",
    kind: "Rhythm Game",
    engine: "Unity · C# · WebGL",
    date: "2025-12",
    client: true,
    clientAssets: true,
    cover: "cover-rgm.webp",
    preview: "rgmclip1.webp",
    tags: ["Unity", "C#", "WebGL", "Rhythm", "Server-driven Content", "Freelance"],
    links: [{ label: "Play on itch.io", url: "https://amirulrsly.itch.io/rhythm-game" }],
    body: [
      "A simple rhythm game inspired by Piano Tiles, built for a client.",
      "It's built in Unity WebGL to be played inside the client's React app, on both mobile and web. To playtest it the way players would, I made my own React app that loads the game, so I could try it on phone and desktop before handing it over.",
      "Each song and its tile sequence are fetched from the server at runtime, picked by a URL parameter, so songs can be added or adjusted from the backend without rebuilding the game.",
      "The itch.io build is a standalone test version: it runs entirely from bundled songs and doesn't connect to the server, so it's for trying out the gameplay."
    ],
    media: ["rgm1.webp", "rgm2.webp", { src: "rgmclip1.webp", clip: true }]
  },
  {
    slug: "battle-quiz",
    play: { type: "game", src: "https://itch.io/embed-upload/14465574?color=07080f", w: 1280, h: 720 },
    title: "Battle Quiz",
    short: "A quiz battler for a client: answer right to attack, answer wrong and spin the roulette.",
    category: "games",
    kind: "Gamified Quiz",
    engine: "Unity · C# · WebGL",
    date: "2025-07",
    client: true,
    clientAssets: true,
    cover: "cover-bq-2.webp",
    preview: "bqclip2.webp",
    tags: ["Unity", "C#", "WebGL", "Quiz", "Freelance"],
    links: [{ label: "Play on itch.io", url: "https://amirulrsly.itch.io/battlequiz" }],
    body: [
      "Another gamified quiz for a client, this time set in a battle.",
      "It's built in Unity WebGL to be played inside the client's React app, on both mobile and web. To playtest it the way players would, I made my own React app that loads the game, so I could try it on phone and desktop before handing it over.",
      "Answer correctly and you attack the enemy: the damage depends on how many times you tap the prompt button before time runs out. Answer wrong and a roulette spins, and whatever it lands on changes your HP.",
      "The questions and their answers aren't built into the game: each set is pulled from the client's backend, so new quizzes can be added without a new build."
    ],
    media: ["bq1.webp", "bq2.webp", "bq3.webp", "bq4.webp", "bq5.webp",
      { src: "bqclip2.webp", clip: true }, { src: "bqclip1.webp", clip: true }, { src: "bqclip3.webp", clip: true }]
  },
  {
    slug: "inflation-game",
    play: { type: "game", src: "https://itch.io/embed-upload/14001143?color=07080f", w: 720, h: 1280 },
    title: "Inflation Game",
    short: "An educational game about addition and inflation: tap jewels until they add up to the target.",
    category: "games",
    kind: "Educational Minigame",
    engine: "Unity · C# · WebGL",
    date: "2025-06",
    client: true,
    clientAssets: true,
    cover: "cover-inf.webp",
    preview: "infclip2.webp",
    tags: ["Unity", "C#", "WebGL", "Educational", "Freelance"],
    links: [{ label: "Play on itch.io", url: "https://amirulrsly.itch.io/inflationgame" }],
    body: [
      "An educational game about addition and how inflation works, built for a client.",
      "It's built in Unity WebGL to be played inside the client's React app, on both mobile and web. To playtest it the way players would, I made my own React app that loads the game, so I could try it on phone and desktop before handing it over.",
      "The player taps numbered jewels until their total matches the number in the box, before time runs out."
    ],
    media: ["inf1.webp", "inf2.webp",
      { src: "infclip2.webp", clip: true }]
  },
  {
    slug: "land-mine-panic",
    play: { type: "game", src: "https://itch.io/embed-upload/13627542?color=07080f", w: 720, h: 1280 },
    title: "Land Mine Panic",
    short: "A memory game for a client: remember where the keys are hidden, or get blown up.",
    category: "games",
    kind: "Memory Minigame",
    engine: "Unity · C# · WebGL",
    date: "2025-05",
    client: true,
    clientAssets: true,
    cover: "cover-lm.webp",
    preview: "lmclip1.webp",
    tags: ["Unity", "C#", "WebGL", "Memory Game", "UI Animation", "Freelance"],
    links: [{ label: "Play on itch.io", url: "https://amirulrsly.itch.io/landmine-panic" }],
    body: [
      "A memory minigame for a client. The player gets a few seconds to memorise where the keys are across the 2 × 2 hole segments, then the keys are buried under dirt.",
      "It's built in Unity WebGL to be played inside the client's React app, on both mobile and web. To playtest it the way players would, I made my own React app that loads the game, so I could try it on phone and desktop before handing it over.",
      "Pick the right hole to find a key; pick wrong and you get bombed and lose health. The part I'm proudest of is the intro animation, with the hole segments dropping in one by one."
    ],
    media: ["lm1.webp", "lm2.webp", "lm3.webp",
      { src: "lmclip1.webp", clip: true }, { src: "lmclip2.webp", clip: true }]
  },
  {
    slug: "speed-reading",
    play: { type: "game", src: "https://itch.io/embed-upload/13579519?color=07080f", w: 720, h: 1280 },
    title: "Speed Reading",
    short: "A reading game for kids that tests speed and comprehension, with three answers to choose from.",
    category: "games",
    kind: "Educational Minigame",
    engine: "Unity · C# · WebGL",
    date: "2025-05",
    client: true,
    clientAssets: true,
    cover: "cover-sr.webp",
    preview: "srclip1.webp",
    tags: ["Unity", "C#", "WebGL", "Educational", "Freelance"],
    links: [{ label: "Play on itch.io", url: "https://amirulrsly.itch.io/speed-reading-game" }],
    body: [
      "A minigame for kids that challenges their reading speed and comprehension, built for a client.",
      "It's built in Unity WebGL to be played inside the client's React app, on both mobile and web. To playtest it the way players would, I made my own React app that loads the game, so I could try it on phone and desktop before handing it over.",
      "Players read a short passage, then pick the right answer from three choices. At heart it is a simple quiz, with extra interactivity and animation to make it fun."
    ],
    media: ["sr1.webp", "sr2.webp", "sr3.webp", "sr4.webp",
      { src: "srclip1.webp", clip: true }, { src: "srclip2.webp", clip: true }]
  },
  {
    slug: "infinite-run",
    play: { type: "game", src: "https://itch.io/embed-upload/17597849?color=07080f", w: 540, h: 960 },
    title: "Infinite Run",
    short: "A Temple Run style runner for a client, controlled by swiping.",
    category: "games",
    kind: "Mobile Runner",
    engine: "Unity · C# · WebGL",
    date: "2025-01",
    client: true,
    clientAssets: true,
    cover: "cover-ir.webp",
    preview: "irclip1.webp",
    tags: ["Unity", "C#", "WebGL", "Swipe Controls", "Procedural Generation", "Freelance"],
    links: [{ label: "Play on itch.io", url: "https://amirulrsly.itch.io/infiniterun" }],
    body: [
      "My attempt at a Temple Run style game, built for a client, and it turned out well.",
      "It's built in Unity WebGL to be played inside the client's React app, on both mobile and web. To playtest it the way players would, I made my own React app that loads the game, so I could try it on phone and desktop before handing it over.",
      "Players swipe up, left and right to jump and turn."
    ],
    media: ["ir1.webp", "ir2.webp",
      { src: "irclip1.webp", clip: true }]
  },
  {
    slug: "maze-quiz",
    play: { type: "game", src: "https://itch.io/embed-upload/13531782?color=07080f", w: 720, h: 1280 },
    title: "Maze Quiz",
    short: "A maze memory game for a client: memorise it from above, then guide a fox through it in the dark.",
    category: "games",
    kind: "Memory Minigame",
    engine: "Unity · C# · WebGL",
    date: "2024-10",
    client: true,
    clientAssets: true,
    cover: "cover-mq.webp",
    preview: "mqclip1.webp",
    tags: ["Unity", "C#", "WebGL", "NavMesh AI", "Freelance"],
    links: [{ label: "Play on itch.io", url: "https://amirulrsly.itch.io/mazequiz-prototype1" }],
    body: [
      "A maze minigame built for a client.",
      "It's built in Unity WebGL to be played inside the client's React app, on both mobile and web. To playtest it the way players would, I made my own React app that loads the game, so I could try it on phone and desktop before handing it over.",
      "The player first sees the whole maze from a bird's-eye view. Then the camera zooms in and their view shrinks to a small circle, so they have to rely on memory to pick the path to the exit. Wrong turns cost health.",
      "It was my first time using Unity's AI NavMesh, and it worked nicely: the fox finds its own way to wherever the player chooses to move."
    ],
    media: ["mq1.webp", "mq2.webp", "mq3.webp", "mq4.webp", "mq5.webp",
      { src: "mqclip1.webp", clip: true }]
  },
  {
    slug: "net-the-numbers",
    play: { type: "game", src: "https://itch.io/embed-upload/20460941?color=07080f", w: 590, h: 960 },
    title: "Net The Numbers",
    short: "My first freelance game: a maths puzzle where you drag a net over a grid to catch the highest possible total.",
    category: "games",
    kind: "Educational Game",
    engine: "Unity · C# · WebGL",
    date: "2024-06",
    client: true,
    clientAssets: true,
    cover: "cover-nn.webp",
    preview: "nnclip1.webp",
    tags: ["Unity", "C#", "WebGL", "Maths", "Drag and Drop", "Freelance"],
    links: [{ label: "Play on itch.io", url: "https://amirulrsly.itch.io/netnumber" }],
    body: [
      "My first freelance game development job: the client asked me to recreate an existing game called Net Number.",
      "It's built in Unity WebGL to be played inside the client's React app, on both mobile and web. To playtest it the way players would, I made my own React app that loads the game, so I could try it on phone and desktop before handing it over.",
      "It's an educational maths game. The player drags a net over a grid of positive and negative numbers to catch the highest possible sum, and only the best possible placement counts as correct.",
      "I remember feeling grateful and really enjoying the challenge. It's where I realised I have a knack for making games for other people, because to me it feels like playing a game."
    ],
    media: ["nn1.webp", "nn2.webp", { src: "nnclip1.webp", clip: true }, { src: "nnclip2.webp", clip: true }, { src: "nnclip3.webp", clip: true }]
  },
  {
    slug: "jumpchain",
    title: "JumpChain",
    short: "The one-week PlayCanvas platformer that got me hired at CraveFX: collect crystals, then chain jumps to climb higher.",
    category: "games",
    kind: "2D Platformer",
    engine: "PlayCanvas · JavaScript · TypeScript",
    date: "2024-02",
    cover: "cover-jc.webp",
    preview: "jcclip1.webp",
    tags: ["PlayCanvas", "JavaScript", "TypeScript", "WebGL", "Platformer", "Hiring Test"],
    links: [{ label: "Play in the browser", url: "https://playcanv.as/p/nDFdxlRG/" }],
    body: [
      "A 2D platformer about jumping past obstacles. Yes, very cliché, but with a twist: collect jump crystals, then time your jump as you land to chain jumps that go higher and higher. The more crystals you have, the longer and higher your chain.",
      "It was the final test in CraveFX's hiring process, after two interviews: one week to make a platformer in PlayCanvas. I had never made a game in JavaScript or PlayCanvas before, so it was my first time with both. PlayCanvas turned out to be very accessible, but hard to work with because of browser limitations.",
      "This game got me hired. Friends who played it loved the concept, and even asked me to make more levels."
    ],
    media: ["jc1.webp", "jc2.webp", { src: "jcclip1.webp", clip: true }, { src: "jcclip2.webp", clip: true }]
  },
  {
    slug: "hotel-check-in",
    play: { type: "game", src: "https://itch.io/embed-upload/9199117?color=07080f" },
    title: "Cozy Cottage: Hotel Check-In",
    short: "A Papers, Please style minigame prototype from my Novalearn internship: spot fake tickets and hand out the right keys.",
    category: "games",
    kind: "Minigame Prototype",
    engine: "Unity · C# · WebGL",
    date: "2023-11",
    cover: "cover-hotel.webp",
    preview: "hotelclip1.webp",
    tags: ["Unity", "C#", "WebGL", "Prototype", "Internship", "Novalearn"],
    links: [{ label: "Play on itch.io", url: "https://amirulrsly.itch.io/hotel-check-in-minigamefornovalearn" }],
    body: [
      "A small proof of concept for a minigame planned for Novalearn's gamified learning website, built during my internship there as a junior developer.",
      "It is a hotel check-in game inspired by Papers, Please. The player checks each guest's ticket against the booking book, makes sure their appearance matches, and hands over the right room key."
    ],
    media: ["hotel1.webp", "hotel2.webp", "hotel3.webp", "hotel4.webp", "hotel5.webp", "hotel6.webp",
      { src: "hotelclip1.webp", clip: true }]
  },
  {
    slug: "grade-4-math",
    play: { type: "game", src: "https://itch.io/embed-upload/8537321?color=07080f" },
    title: "Grade 4 Math Activities",
    short: "The gamified math quiz I built as Novalearn's hiring test. It got me the internship.",
    category: "games",
    kind: "Gamified Quiz",
    engine: "Unity · C# · WebGL",
    date: "2023-08",
    cover: "cover-math.webp",
    preview: "mathclip1.webp",
    tags: ["Unity", "C#", "WebGL", "Drag and Drop", "Educational"],
    links: [{ label: "Play on itch.io", url: "https://amirulrsly.itch.io/grade-4-math" }],
    body: [
      "The test Novalearn gave me before hiring me as a junior developer intern: take five grade 4 math questions and gamify them.",
      "I kept the game layer light on purpose. Players answer with buttons that raise and lower values, and by dragging objects into the right place. I passed, and got the internship."
    ],
    media: ["math1.webp", "math2.webp", "math3.webp",
      { src: "mathclip1.webp", clip: true }, { src: "mathclip2.webp", clip: true }]
  },
  {
    slug: "dnd-seraphim",
    hidden: true,
    title: "Seraphim: DnD Character Commission",
    short: "My first Fiverr commission: a seraphim character for a Dungeons & Dragons campaign, from sketch to full render.",
    category: "art",
    kind: "Character Design Commission",
    engine: "Clip Studio Paint",
    date: "2024-09",
    client: true,
    cover: "cover-dnd.webp",
    tags: ["Character Design", "Illustration", "Commission", "Fiverr"],
    links: [],
    body: [
      "My first commission on Fiverr, for a client named Inari8: a character of the seraphim race from Dungeons & Dragons.",
      "Girls and wings were two things I struggled to draw, so this one stretched me, and I love how it turned out. The gallery walks through the whole process: sketch, line art, flat colour, half render, glow lines and the full render."
    ],
    media: ["dnd6.webp", "dnd1.webp", "dnd2.webp", "dnd3.webp", "dnd4.webp", "dnd5.webp"]
  },
  {
    slug: "fuji-dojo",
    title: "Fuji Dojo Cafe",
    short: "A menu ordering GUI for a cafe. I built the back end for our group.",
    category: "apps",
    kind: "Desktop GUI App",
    engine: "Java · NetBeans",
    date: "2022-02",
    cover: "cover-fuji.webp",
    tags: ["Java", "Apache NetBeans", "Back end", "Group Project"],
    links: [],
    body: [
      "A graphical menu ordering system my group developed for a mini project, built in Apache NetBeans. I was responsible for the back end.",
      "The finished app takes orders, edits them, keeps a running total and prints a receipt with the order list and total price."
    ],
    media: ["fujidojo01.webp", "fujidojo02.webp"]
  },
  {
    slug: "sit-and-stay",
    hidden: true,
    title: "Sit and Stay",
    short: "A portable massage chair designed to tight size, material and budget limits.",
    category: "art",
    kind: "Product Design",
    engine: "Clip Studio Paint",
    date: "2022-08",
    cover: "cover-sitstay.webp",
    tags: ["Product Design", "Technical Illustration"],
    links: [],
    body: [
      "A product design for the entrepreneurship course in my degree. The brief was a portable massage chair that stays marketable within strict limits on dimensions, materials and budget."
    ],
    media: ["sitstay1.webp", "sitstay2.webp", "sitstay3.webp", "sitstay4.webp", "sitstay5.webp", "sitstay6.webp", "sitstay7.webp"]
  },
  {
    slug: "covid-busters-brawler",
    title: "Covid Busters: Brawler Sprites",
    short: "The brawler hero I drew and animated for Covid Busters: a 8-frame attack animation and nine battle poses.",
    category: "art",
    kind: "2D Sprite Animation",
    engine: "Clip Studio Paint",
    date: "2022-06",
    cover: "cover-brawler.webp",
    preview: "brawler-attack.webp",
    tags: ["2D Animation", "Sprite Art", "Frame-by-frame", "Character Design", "Clip Studio Paint"],
    links: [],
    body: [
      "A 2D sprite brawler character I drew and animated for my UiTM game assignment, Covid Busters.",
      "At the time I was very passionate about fighting game poses and animation, and I was heavily inspired by Street Fighter 6, which had just been revealed, and by the hand-drawn 2D animation in Indivisible.",
      "It has nine static battle poses and one frame-by-frame attack animation (8 frames). With limited time, the attack was the only move I could fully animate, because I also had to build the game's mechanics myself. I'm still really happy with how it turned out.",
      "The pose sheet shows every pose on one page: idle, ready, ready weapon, dash, defend, hurt, return, victory and dead, plus the peak frame of the attack."
    ],
    media: ["brawler-poses.webp", { src: "brawler-attack.webp", clip: true }]
  },
  {
    slug: "covid-busters-swordmaster",
    title: "Covid Busters: Swordmaster Sprites",
    short: "The swordmaster hero I drew and animated for Covid Busters: a 10-frame attack animation and nine battle poses.",
    category: "art",
    kind: "2D Sprite Animation",
    engine: "Clip Studio Paint",
    date: "2022-06",
    cover: "cover-swordmaster.webp",
    preview: "swordmaster-attack.webp",
    tags: ["2D Animation", "Sprite Art", "Frame-by-frame", "Character Design", "Clip Studio Paint"],
    links: [],
    body: [
      "A 2D sprite swordmaster character I drew and animated for my UiTM game assignment, Covid Busters.",
      "At the time I was very passionate about fighting game poses and animation, and I was heavily inspired by Street Fighter 6, which had just been revealed, and by the hand-drawn 2D animation in Indivisible.",
      "It has nine static battle poses and one frame-by-frame attack animation (10 frames). With limited time, the attack was the only move I could fully animate, because I also had to build the game's mechanics myself. I'm still really happy with how it turned out.",
      "The pose sheet shows every pose on one page: idle, ready, ready weapon, dash, defend, hurt, return, victory and dead, plus the peak frame of the attack."
    ],
    media: ["swordmaster-poses.webp", { src: "swordmaster-attack.webp", clip: true }]
  },
  {
    slug: "jawi-nft",
    play: { type: "video", src: "https://www.youtube-nocookie.com/embed/2gbniv4gCBc?autoplay=1&rel=0&start=37&end=122" },
    title: "Jawi NFT Intro Sequence",
    short: "A commissioned intro sequence for the first episode of an animation studio's series.",
    category: "art",
    kind: "Art Commission",
    engine: "Clip Studio Paint",
    date: "2021-11",
    client: true,
    cover: "cover-jawi.webp",
    preview: "jawiclip1.webp",
    tags: ["Illustration", "Backgrounds", "Commission", "Clip Studio Paint"],
    links: [{ label: "Watch the episode on YouTube (00:37 to 02:02)", url: "https://www.youtube.com/watch?v=2gbniv4gCBc" }],
    body: [
      "My first art commission, for an NFT animation studio. The client asked me to draw the introduction sequence for the first episode of their animation.",
      "It pushed me, because the job was mostly backgrounds, which were not my strong suit. I finished the commission and the client was happy with it. My part of the video runs from 00:37 to 02:02."
    ],
    media: [{ src: "jawiclip1.webp", clip: true }, "jawi1.webp", "jawi2.webp", "jawi3.webp", "jawi4.webp", "jawi5.webp"]
  },
  {
    slug: "astralis",
    title: "Astralis: Webtoon Series Test",
    short: "A medieval fantasy webtoon I wrote and drew, tested on desktop and phone. 2.5 chapters finished.",
    category: "art",
    kind: "Webtoon",
    engine: "Clip Studio Paint",
    date: "2020-10",
    cover: "cover-astralis.webp",
    preview: "astralisclip2.webp",
    tags: ["Comics", "Storytelling", "Character Design", "Paneling", "Clip Studio Paint"],
    links: [],
    body: [
      "A test of how my art reads on a webtoon site, in a desktop browser and on a phone. It was a passion project: my own webtoon series in a medieval fantasy setting.",
      "Astralis is about humans who gain powers from the stars that could help them flourish, but human nature leads them to misuse those powers for personal gain and start a war against each other.",
      "I started it in 2020 while waiting for my UPU result to begin my degree. I finished 2.5 chapters before balancing it with my studies got too hard. It is unfinished, but I am happy with how it turned out.",
      "It also showed me I needed to improve my writing and my background art. That realisation is what got me reading novels and drawing more backgrounds."
    ],
    media: ["astralis1.webp", "astralis2.webp", "astralis3.webp",
      { src: "astralisclip1.webp", clip: true }, { src: "astralisclip2.webp", clip: true }, { src: "astralisclip3.webp", clip: true }]
  },
  {
    slug: "flat-tire-storyboard",
    title: "Flat Tire: Storyboard",
    short: "The storyboard I drew for the Flat Tire animation: 11 pages of shots, plus the character line-up.",
    category: "art",
    kind: "Storyboard",
    engine: "Clip Studio Paint",
    date: "2021-06",
    cover: "cover-storyboard.webp",
    tags: ["Storyboarding", "Shot Planning", "Character Design", "Clip Studio Paint"],
    links: [],
    body: [
      "The storyboard I drew for our 2D short animation assignment, Flat Tire: 11 pages planning every scene and shot, plus a character sheet.",
      "It was my first time storyboarding, and it showed me how useful a storyboard is once you start animating. Everything went smoothly, and we could focus purely on the animation."
    ],
    media: ["sb1.webp", "sb2.webp", "sb3.webp", "sb4.webp", "sb5.webp", "sb6.webp", "sb7.webp", "sb8.webp", "sb9.webp", "sb10.webp", "sb11.webp", "sb12.webp"]
  },
  {
    slug: "flat-tire",
    play: { type: "video", src: "https://www.youtube-nocookie.com/embed/7HZfgsFyH0E?autoplay=1&rel=0" },
    title: "Flat Tire: 2D Animation",
    short: "A 2D short animation. I handled the animation, character design, backgrounds and storyboard.",
    category: "art",
    kind: "2D Animation",
    engine: "Adobe Animate",
    date: "2021-06",
    cover: "cover-flat-1.webp",
    preview: "flatclip1.webp",
    tags: ["Adobe Animate", "Character Design", "Storyboarding", "Backgrounds"],
    links: [{ label: "Watch on YouTube", url: "https://youtu.be/7HZfgsFyH0E" }],
    body: [
      "A 2D short story animation made in Adobe Animate for a group project on multimedia elements.",
      "As the only digital artist in the group, I handled most of the art: the animation, character design, background art and storyboarding, while juggling other commissions and assignments."
    ],
    media: [{ src: "flatclip1.webp", clip: true }, "flat1.webp", "flat2.webp", "flat3.webp", "flat4.webp", "flat5.webp"]
  }
];

// Work history, newest first. end: null means "Present"; durations are worked out like LinkedIn's.
// projects: slugs from PROJECTS above, shown as links under that company.
window.EXPERIENCE = [
  {
    company: "CraveFX",
    url: "https://cravefx.com/",
    logo: "exp/cravefx-logo.png",
    photos: ["exp/cravefx-1.jpg", "exp/cravefx-2.jpg", "exp/cravefx-3.jpg", "exp/cravefx-4.jpg"],
    place: "Kuala Lumpur, Malaysia · Hybrid",
    roles: [
      { title: "Junior Interactive Media and Game Developer", type: "Full-time", start: "2025-02", end: null,
        text: "Develop client projects in Unity, Unreal Engine and PlayCanvas. I developed the two apps of the Singapore River Cruise by WaterB boat guide and still look after them: the passenger web app, built from scratch and bridged to the boat app over Socket.IO so GPS positions line up on both maps, and river snapping to keep the boats on course. Other work includes test builds for the National Museum of Singapore's Glass Rotunda installation, the gameplay front end of an unreleased card game, and porting an unreleased 3D action game to WebGPU and Android.",
        skills: ["Unity", "Unreal Engine", "PlayCanvas", "Game Development", "Web Application Development"] },
      { title: "Junior Interactive Developer", type: "Contract", start: "2024-03", end: "2025-02",
        text: "Built the per-visitor companions' pathfinding and their navigation to live MQTT coordinates in Unreal Engine, synced across an nDisplay cluster, for the National Museum of Singapore's Glass Rotunda installation, and worked on the NHB Kebaya game in PlayCanvas.",
        skills: ["Game Development", "Unity", "Unreal Engine", "PlayCanvas"] }
    ],
    projects: ["singapore-odyssea", "waterb-boat-app", "waterb-web-app", "kebaya-quest", "unreleased-action-game", "unreleased-card-game", "jumpchain"]
  },
  {
    company: "NovaLearn.org",
    url: "https://www.novalearn.org/en",
    logo: "exp/novalearn-logo.png",
    photos: ["exp/novalearn-1.jpg", "exp/novalearn-2.jpg"],
    place: "Kuala Lumpur, Malaysia · On-site",
    roles: [
      { title: "Junior Developer", type: "Full-time", start: "2024-01", end: "2024-03",
        text: "Oversaw the company's learning management system (LMS), learning and working hands-on with cloud services, PHP, SQL and Linux (Ubuntu). I also did R&D on React Native with a Unity wrapper (Unity embedded in the app) for the company's educational app, and built a working prototype.",
        skills: ["PHP", "SQL", "Linux", "Cloud Services"] },
      { title: "Game Design Intern", type: "Internship", start: "2023-09", end: "2023-12",
        text: "Helped develop educational games and minigames for grade schoolers: programming, design and documentation in Unity and C#, in an agile team.",
        skills: ["Unity", "C#", "Game Design"] }
    ],
    projects: ["hotel-check-in", "grade-4-math"]
  },
  {
    // Education: shown in the Experience section, kept out of the timeline's work entries.
    company: "UiTM Shah Alam",
    url: "https://www.uitm.edu.my/en/",
    education: true,
    logo: "exp/uitm-logo.png",
    photos: ["exp/uitm-1.jpg", "exp/uitm-2.jpg", "exp/uitm-3.jpg", "exp/uitm-4.jpg"],
    place: "Universiti Teknologi MARA · Selangor, Malaysia",
    years: "2020 – 2023",
    roles: [
      { title: "BCS (Hons.) Multimedia Computing", type: "Degree", years: "2020 – 2023 · CGPA 3.64",
        text: "Game development, animation and multimedia. My final year project was Kanamoji, an educational game with an intelligent enemy AI.",
        skills: ["Unity", "C#", "Game AI", "2D Animation"] }
    ],
    projects: ["kanamoji", "rhythm-hero", "covid-busters", "flat-tire"]
  }
];

// Hero wall: these projects' clips come first, these go to the far end of the rows.
window.HERO_FIRST = ["singapore-odyssea", "waterb-boat-app", "waterb-web-app", "kebaya-quest"];
window.HERO_LAST = ["hotel-check-in", "grade-4-math"];
// Which projects lead each row of the hero wall, beside the profile card: top, middle, bottom.
window.HERO_ROWS = [["kebaya-quest"], ["singapore-odyssea"], ["waterb-boat-app", "waterb-web-app"]];

// Clips left off the hero wall because they look almost the same as another clip of that project.
window.HERO_SKIP = ["wbboatclip2.webp", "wbwebclip2.webp", "wbwebclip3.webp", "wbwebclip4.webp", "bqclip1.webp", "bqclip3.webp", "covgif1.webp", "covgif3.webp", "covgif4.webp", "covgif5.webp",
  "fypgif2.webp", "fypgif4.webp", "jcclip2.webp", "nnclip2.webp", "nnclip3.webp", "rhygif3.webp", "rigclip2.webp", "srclip2.webp"];

// Projects that belong together. Each project page links to the others in its group(s).
window.RELATED = [
  ["covid-busters", "covid-busters-brawler", "covid-busters-swordmaster"],
  ["flat-tire", "flat-tire-storyboard"],
  ["waterb-boat-app", "waterb-web-app"],
  ["kanamoji", "2d-skeleton-rigging"],
  ["kanamoji", "covid-busters-brawler", "covid-busters-swordmaster"]
];
