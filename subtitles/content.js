// Built by build.mjs from the published site. Edit the site's data files, not this.
window.CC = {
 "name": "Matthew A. Cottrell",
 "headline": "I take complicated software apart, then put it back simpler.",
 "description": "Product designer. I take complicated software apart, then put it back simpler: enterprise IT, design systems, accessibility and AI tooling.",
 "footerLine": "Product designer. Enterprise IT, design systems, accessibility and AI tooling.",
 "since": 2009,
 "availability": "Open to new projects",
 "social": [
  {
   "label": "LinkedIn",
   "url": "https://www.linkedin.com/in/classiccottrell/"
  },
  {
   "label": "GitHub",
   "url": "https://github.com/Classiccottrell"
  },
  {
   "label": "Substack",
   "url": "https://classiccottrell.substack.com/"
  },
  {
   "label": "Instagram",
   "url": "https://www.instagram.com/classiccottrell"
  }
 ],
 "contact": {
  "label": "LinkedIn",
  "url": "https://www.linkedin.com/in/classiccottrell/"
 },
 "bio": [
  "I’m a product designer. For seven years I’ve designed enterprise IT software, the kind of tool people use all day at work and only notice when it slows them down. I like the complicated parts. I take them apart until they make sense, then put them back together with fewer steps and clearer status. Before that I spent six years in [creative services](/work/creative-services/), designing campaigns for adidas, the NBA and E.D. Smith.",
  "Outside the day job I build the tools I wish I’d had: VPAT Vault for accessibility reports, linefield for generative backgrounds, Forma for 3D renders, and the Agent Bench, which runs my own projects. I write about design and AI on Substack, and I draw ink portraits of film characters who stuck with me."
 ],
 "signature": {
  "gap": 0.12,
  "takes": {
   "a": {
    "stem": "M338 52 C326 180 312 330 308 440 C305 520 303 590 312 650",
    "bar": "M66 458 C150 482 260 468 330 442 C430 432 600 446 732 426"
   },
   "b": {
    "stem": "M222 55 C236 150 248 280 258 400 C262 500 264 600 276 692",
    "bar": "M65 462 C120 442 200 418 260 408 C340 392 440 385 520 405 C580 420 620 434 648 440"
   }
  }
 },
 "desk": {
  "src": "assets/self-desk-ink.webp",
  "width": 725,
  "height": 1020,
  "alt": "A stencil from a photo of my desk from above: a phone, keys, pens, sunglasses, sticky notes and a cable.",
  "caption": "My desk on a normal day."
 },
 "hire": {
  "headline": "Bring me a problem.",
  "standfirst": "I take on a few projects at a time, and every one starts with a message.",
  "help": [
   "Taking a complicated workflow apart and putting it back simpler.",
   "Turning a design system into rules a script can check.",
   "Accessibility audits that end in a VPAT you can publish.",
   "Setting up an AI workspace your team can see into."
  ],
  "steps": [
   "I read every message myself.",
   "If it’s a fit, we book a 30-minute teardown call. I bring three questions and one sketch.",
   "You get a short written plan: scope, timeline and price."
  ],
  "figure": {
   "src": "assets/self-studio-ink.webp",
   "width": 900,
   "height": 840,
   "alt": "A stencil from a photo of my art corner: an easel on the right, a shelf of paints and jars, a toolbox, and the cat asleep on a drop cloth.",
   "caption": "The corner where the drawings happen."
  }
 },
 "work": [
  {
   "slug": "vpat-vault",
   "number": 1,
   "title": "VPAT Vault",
   "kind": "Product",
   "group": "Products",
   "featured": true,
   "summary": "Scan a site, get a bug sheet and a VPAT 2.5 draft. A person signs off every row.",
   "standfirst": "A free-beta accessibility toolkit: a terminal scanner, a Chrome extension and nine Claude prompts that turn real evidence into a VPAT 2.5 draft without inventing a single rating.",
   "take": "T-04",
   "year": 2026,
   "role": "Design and build",
   "status": "Free beta",
   "stack": "Python CLI · Playwright + axe-core · Chrome extension (Manifest V3) · Claude prompts",
   "numbers": [
    "3 tools, one pipeline",
    "9 prompts",
    "VPAT 2.5"
   ],
   "links": [
    {
     "label": "vpat.classiccottrell.ca",
     "url": "https://vpat.classiccottrell.ca/"
    }
   ],
   "plate": {
    "src": "assets/vpat-vault-cli.webp",
    "width": 1360,
    "height": 741,
    "alt": "The WCAG CLI home screen in a terminal: a large WCAG logo, Accessibility scanner, wcag-toolkit 0.2.0, Setup ready, and a menu: 1 Check my setup (selected), 2 Sign in and save a session, 3 Scan a whole site, 4 Scan one page, 5 Scan code, 6 Make a VPAT draft from a bug sheet, 7 Open the how-to site, 0 Quit.",
    "caption": "The WCAG CLI home screen. Type wcag, pick a number, and it walks you from setup to a VPAT draft.",
    "callouts": []
   },
   "pullQuote": null,
   "note": "VPAT Vault is in free beta and changing week to week, so this page is a snapshot from November 2026.",
   "sections": [
    {
     "paragraphs": [
      "A VPAT is a promise someone else relies on. A buyer reads \"Supports\" and assumes a person checked. Most teams either pay for an audit they can't repeat, or paste scan results into a template and hope. I built VPAT Vault so the evidence and the claim never come apart."
     ]
    },
    {
     "heading": "A clean scan is not a clean bill of health",
     "image": {
      "src": "assets/vpat-vault-site.webp",
      "width": 1100,
      "height": 619,
      "alt": "The VPAT Vault site: the headline Evidence in, Claims checked, beside a framed terminal capture of a WCAG CLI scan."
     },
     "paragraphs": [
      "Automated checks find some accessibility problems, not all of them. So the rule the whole toolkit is built on is simple: a scan can draft \"Partially Supports\" at most. It never writes \"Supports\". On the demo store, one crawl found 30 problems on 5 pages and drafted 5 criteria. The other 50 were left out, not rated, because no tool can see them. A reviewer still owns every row."
     ]
    },
    {
     "heading": "Three tools, one pipeline",
     "paragraphs": [
      "The WCAG CLI crawls a site, a signed-in app or a codebase on your own machine and writes a bug sheet, a whole-site summary, reviewer files and a VPAT draft, with PDF, Excel and Word exports.",
      "The Chrome extension scans the page you're on with axe-core, keeps everything local, and exports JSON. `wcag-scan --from-evidence` turns those exports into the same bug sheet and draft.",
      "Nine prompts run inside Claude Code or Codex. They turn reviewed evidence into ITI-labelled rows, and a small renderer escapes them into fixed HTML. Every tool is free while it's in beta."
     ]
    },
    {
     "heading": "Roadmap",
     "intro": "From working tools to a VPAT a team can publish with confidence.",
     "roadmap": [
      {
       "label": "Prompt workflow",
       "status": "Shipped",
       "detail": "Nine prompts, a validator, a report schema and a renderer that escapes everything."
      },
      {
       "label": "WCAG CLI",
       "status": "Shipped",
       "detail": "Pages, whole sites, signed-in apps and codebases. Bug sheet, site summary, VPAT draft, PDF, Excel and Word."
      },
      {
       "label": "Chrome scanner",
       "status": "In progress",
       "detail": "Works today as an unpacked extension. Chrome Web Store listing is next."
      },
      {
       "label": "Attach context",
       "status": "Planned",
       "detail": "Bring manual test notes, screen reader results and screenshots in beside the scan."
      }
     ]
    }
   ],
   "rules": [],
   "secs": 92
  },
  {
   "slug": "linefield",
   "number": 2,
   "title": "linefield",
   "kind": "Generative art",
   "group": "Products",
   "featured": true,
   "summary": "Thirty-two generative backgrounds you own outright.",
   "standfirst": "Thirty-two generative line-art backgrounds you own outright.",
   "take": "T-02",
   "year": 2026,
   "role": "Design and build",
   "status": "Live, v2",
   "stack": "Canvas 2D, no dependencies",
   "numbers": [
    "32 pieces",
    "479 controls",
    "0 dead"
   ],
   "links": [
    {
     "label": "Gallery",
     "url": "https://classiccottrell.github.io/linefield/"
    },
    {
     "label": "Source",
     "url": "https://github.com/Classiccottrell/linefield"
    }
   ],
   "plate": {
    "src": "assets/linefield.webp",
    "width": 1360,
    "height": 1611,
    "alt": "The top of the linefield gallery: the headline Generative backgrounds, shipped as one file, a short intro, the Wake overlay panel, seven collection filters, and the first row of the Currents collection, three monochrome hairline pieces on near-black.",
    "caption": "The gallery: thirty-two pieces in seven collections, monochrome by default.",
    "callouts": [
     {
      "x": 79,
      "y": 57,
      "text": "Seven collections behind one filter. Old Roads is the newest."
     },
     {
      "x": 80,
      "y": 48,
      "text": "Wake, an opt-in pointer overlay, kept out of the pieces."
     },
     {
      "x": 17,
      "y": 76,
      "text": "Stills by default. The card you point at runs live."
     }
    ]
   },
   "pullQuote": "So the checks are scripts now instead of opinions.",
   "sections": [
    {
     "paragraphs": [
      "A background is the kind of thing you should own outright. It sits on your site for years, it should not phone home, and when you want it slower or bluer you should be able to open the file and change it.",
      "linefield is thirty-two of them. Each piece is one HTML file with no dependencies and no build step. Tune it with the on-screen controls, hit export, and you get a standalone file with your settings baked in. Paste it into any page and it runs."
     ]
    },
    {
     "heading": "What it is",
     "intro": "Thirty-two pieces in seven collections, one shared control surface:",
     "items": [
      {
       "lead": "Monochrome by default.",
       "text": "Near-white hairlines on near-black, one subject per frame, and room left for your headline. Brightness comes from lines crossing, not from colour. Colour is still one preset away. It isn’t the default any more."
      },
      {
       "lead": "Framed by one slider.",
       "text": "Scale runs every piece from a small object with room around it to edge to edge across the screen. The defaults sit wherever each piece reads best at full width, not in a thumbnail."
      },
      {
       "lead": "Sixteen controls on every piece.",
       "text": "Scale, speed, stroke, opacity, saturation, color mode, two colors, two hues, invert, glow, angle, motion, phase and density, plus whatever each piece needs on its own. A script drives every control on every piece and diffs the rendered frames: 479 controls, none of them dead. It exists because twice a control shipped that read its value and changed nothing, and both times a human review passed it."
      },
      {
       "lead": "Five ways out.",
       "text": "A baked HTML file with every shared module inlined, the untouched source, PNG at 2x or 4x, SVG, and a written prompt describing the current settings. The baked file is the point. It has zero external references, so it runs from any folder on any host. For decks and mockups there is also a pack of square stills of every piece, and a catalogue listing each piece’s empty zone and controls."
      },
      {
       "lead": "Two new materials.",
       "text": "Dune is a ridge of film grain under one low light. Swell is an ocean swell drawn as a halftone screen, where the size of each dot carries the light. Both step outside pure linework, and both still run in plain Canvas 2D."
      },
      {
       "lead": "Two themed series.",
       "text": "Space is five pieces: a planet’s magnetic tail pinching where it reconnects, a galaxy seen edge-on with its dust lane turning, a stream of stars torn between two galaxies, a cratered planet’s dawn line seen from low orbit, and a dust cloud cut out of a starfield. Old Roads is mythic landscape: signal fires lighting peak to peak along a range, snow streaming off a high pass, and an old road you travel along as it drops behind each rise. No glowing planets, no spirals. Each one started as a throwaway sketch and was only built once it held up at full width and in motion."
      },
      {
       "lead": "A gallery that will not cook your laptop.",
       "text": "Thirty-two canvas animations running at once will crawl, so the grid shows stills and swaps only the card you are pointing at for a live preview. One at a time, torn down when you look away. Keyboard focus does the same thing, because hover-only interaction is invisible to anyone not using a mouse."
      }
     ]
    },
    {
     "heading": "What it actually took",
     "paragraphs": [
      "Drawing the pieces was the easy half. The hard half was catching the things that look correct on paper. A control whose maths is right but whose effect is smaller than the line it draws. A baked export that silently produced a blank page for two pieces because a new module was never registered for inlining, which two separate reviews reported as passing.",
      "The worst one was not a bug at all. Five pieces shipped that were each individually fine and collectively looked like one thing, because every review judged a piece against its own intent and never against the others.",
      "So the checks are scripts now instead of opinions. The build refuses to run when the manifest, the pieces and the README disagree. The control audit fails on anything that reads a value without changing a pixel. And the last gate before shipping is looking at all of them side by side, which is the only one that would have caught the thing a person actually noticed."
     ]
    },
    {
     "heading": "Version two",
     "paragraphs": [
      "Version one worked and still looked like a demo. Laid out side by side, the problem was colour. Every piece had its own saturated hue, so eighteen pieces read as eighteen different products instead of one collection.",
      "So version two is monochrome first. Every piece was redrawn as one object: hairlines, one bright point, and a lot of empty space for whatever sits on top of it. A new gate fails the build if a default carries colour or marks too much or too little of the frame.",
      "Then it went too far the other way. On a wide screen most pieces were an island in the middle of the dark, so Scale became the framing control and the defaults moved up until each piece uses the canvas.",
      "Later, a galaxy I loved as a still turned out to move like a smudge. Every star faded on its own cycle, and a thousand separate fades average into a boil the eye can’t follow. So now every sketch gets a motion pass and an ink measurement before anyone picks it, because the version you fall for should be the version that can ship.",
      "There is no target count. A new piece ships when it clears the same gates as the rest."
     ]
    }
   ],
   "rules": [
    "R-01"
   ],
   "secs": 252
  },
  {
   "slug": "forma",
   "number": 3,
   "title": "Forma",
   "kind": "Tool",
   "group": "Products",
   "featured": false,
   "summary": "Pick a shape, set the light, export a transparent PNG, or run it live on your own page.",
   "standfirst": "Pick a shape, set the light, export a transparent PNG, or run it live on your own page.",
   "take": null,
   "year": 2026,
   "role": "Design and build",
   "status": "Live, v1 in review",
   "stack": "Three.js · runs in the browser, no server",
   "numbers": [
    "30 shapes",
    "21 materials",
    "Solid, liquid or gas"
   ],
   "links": [
    {
     "label": "Open the editor",
     "url": "https://classiccottrell.github.io/forma/editor/"
    },
    {
     "label": "Source",
     "url": "https://github.com/Classiccottrell/forma"
    }
   ],
   "plate": {
    "src": "assets/forma.webp",
    "width": 1360,
    "height": 900,
    "alt": "Forma editor with a copper torus knot against a dark backdrop and the complete environment picker open, with Midnight selected.",
    "caption": "Forma editor. Shape, material and light in one canvas.",
    "callouts": [
     {
      "x": 38,
      "y": 52,
      "text": "Shape, material and light in one canvas."
     },
     {
      "x": 83,
      "y": 40,
      "text": "Six environments. Midnight is selected."
     },
     {
      "x": 96,
      "y": 10.3,
      "text": "One search box filters every picker."
     }
    ]
   },
   "pullQuote": null,
   "sections": [
    {
     "paragraphs": [
      "A 3D shape on a transparent background is a small ask, and it should not need an account.",
      "Forma is a shape playground that runs in the browser. Pick a shape, give it a material, set the light, and export a transparent PNG. The same composition can also become a live object on any page. Nothing uploads, and nothing needs a server.",
      "Under the editor is a typed engine that treats shape, material, environment and effect as four separate choices that compose. That is why the same composition can leave as a PNG or as a snippet you paste into a page."
     ]
    },
    {
     "heading": "What it is",
     "intro": "One canvas, four choices, and a way out:",
     "items": [
      {
       "lead": "Shape, material, environment, effect.",
       "text": "Thirty shapes, twenty-one materials, eleven environments and nine effects, plus presets to start from. A shape can also turn into matter: solid, liquid or gas, pulled apart by the pointer or by the page's scroll."
      },
      {
       "lead": "Three ways out.",
       "text": "A transparent PNG, a copyable embed that runs live on a page, or a standalone HTML file that opens from disk."
      },
      {
       "lead": "Quiet controls.",
       "text": "Search filters every picker. H hides the panel. Reset returns to the opening scene. Arrow keys move through the shape grid. On a phone the panel starts collapsed so the shape gets the screen."
      },
      {
       "lead": "Free, and yours.",
       "text": "MIT licensed, no signup, no server. Self-host it or fork it."
      }
     ]
    },
    {
     "heading": "What it actually took",
     "paragraphs": [
      "The hard part is invisible. Every time you switch a shape or a material, the engine has to hand the old one back to the GPU. Miss one and the tab slowly eats memory. So the test suite cycles compositions at least fifty times across a stratified sample of 360 shape, material and environment combinations, and checks that nothing is left behind.",
      "The render loop is the other quiet piece. One frame scheduler drives everything and pauses when the tab is hidden, so a tab you forgot about is not still rendering."
     ]
    },
    {
     "heading": "What the rework changed",
     "paragraphs": [
      "The first version was a sphere and a dropdown. The rework started with the object: framing that leaves room for dispersed matter, shapes that were inside out or looked alike, and reflections that exist in every environment instead of two. Each phase had a review page before the next one started.",
      "Then the object got company. Matter lets a solid melt into liquid or gas, driven by a slider, a loop, the pointer, or scroll. Around it sit a soft haze and a field of dust, and the Deep Space backdrop is generated from a seed, so it looks the same on every visit.",
      "The last stretch was delivery and finish. The embed used to point at a bundle nobody hosted. Now the site serves it, the snippet loads only when it nears the screen, and the export menu carries the view you set. A pass for phones, keyboards and contrast followed, checked with axe-core against the live editor. The homepage and gallery are next, and they are getting their own redesign."
     ]
    }
   ],
   "rules": [],
   "secs": 142
  },
  {
   "slug": "agent-bench",
   "number": 4,
   "title": "The Agent Bench",
   "kind": "Agent system",
   "group": "Agents",
   "featured": false,
   "summary": "A folder that turns an AI chat tool into an operating environment.",
   "standfirst": "Agent Workspace Template and Agentic Light: a folder that turns an AI chat tool into an operating environment, and the same bench with the night shift removed.",
   "take": "T-09",
   "year": 2026,
   "role": "Design and build",
   "status": "Private, with a public light fork",
   "stack": "Codex, Claude Code or the Gemini CLI · plain Markdown",
   "numbers": [
    "7 scoped agents",
    "6 presets",
    "4 providers"
   ],
   "links": [
    {
     "label": "Agentic Light source",
     "url": "https://github.com/Classiccottrell/Agentic_Light"
    }
   ],
   "plate": {
    "src": "assets/agentic-light.webp",
    "width": 1360,
    "height": 822,
    "alt": "The Agentic Light status dashboard on a dark page: a health banner reading 59 pass, 2 warn, 0 fail, category chips, and the first three preset cards.",
    "caption": "Repository health and specialization presets.",
    "callouts": [
     {
      "x": 82,
      "y": 15,
      "text": "The run reports its own health: 59 pass, 2 warn, 0 fail."
     },
     {
      "x": 81.5,
      "y": 33.5,
      "text": "Every check is named and counted."
     },
     {
      "x": 31,
      "y": 78.5,
      "text": "Preset pages are generated from the config files."
     }
    ]
   },
   "pullQuote": null,
   "sections": [
    {
     "paragraphs": [
      "Every new AI project started the same way. Copy the agents folder. Copy the skills. Re-add the MCP servers. Re-explain my whole life to a fresh chat window. The work compounded; the setup never did.",
      "The tools get smarter every month. The workspace around them stays dumb. What I wanted was closer to a wood shop than a chat: one bench, tools on the wall, sawdust swept up by someone else overnight."
     ]
    },
    {
     "heading": "What it is",
     "intro": "One folder holds the agents, tools and routines I use across projects:",
     "items": [
      {
       "lead": "An orchestrator and seven scoped agents.",
       "text": "The root agent breaks work down and hands it to a specialist: architect, coder, engineering manager, archivist, curator, plus a creative director for brand and copy and a QA agent that gatekeeps production pull requests. The five core roles ship for all three CLIs; QA runs on Codex and Claude, creative direction on Claude only. Each one owns its lane and nothing else."
      },
      {
       "lead": "Vault Brain, a second brain in plain Markdown.",
       "text": "Clip a web page in your browser and a background job reads it overnight, files it into a wiki, and cross-links it to everything you already know. Raw notes get the same treatment. Nothing evaporates in chat history."
      },
      {
       "lead": "Background jobs that keep it honest.",
       "text": "Daily ingest, a Friday close-out that summarizes the week, a Monday job that starts the next one, a health check every four hours, and an hourly sync that keeps new skills stocked on the shelf. When something breaks, the system says so before you notice."
      }
     ],
     "outro": "The template runs on Codex, Claude Code, or the Gemini CLI, and picks up the GitHub CLI and Playwright when they are installed, so the agents push code and test pages as shell commands instead of burning tokens on plumbing. Built for the Mac first; the agents and the vault run anywhere the CLI does. If you want the same bench without the night shift, that is Agentic Light."
    },
    {
     "heading": "The UX thinking",
     "items": [
      {
       "lead": "One owner per layer.",
       "text": "Delivery owns the projects, automation owns the schedule, knowledge owns the vault. Nothing falls through the cracks, because every crack has a name on it."
      },
      {
       "lead": "Boring formats win.",
       "text": "The vault is plain Markdown and the files are the store. If I walk away from every tool in this stack tomorrow, the knowledge walks with me."
      },
      {
       "lead": "The system reports its own health.",
       "text": "Trust in automation is a UX problem, and visibility is the fix. A status page tells me which job failed while I slept and what to do about it, and the docs ship with a failure-mode playbook: what breaks, why, and the exact prompt to hand a model to fix it."
      }
     ]
    },
    {
     "heading": "The light fork: Agentic Light",
     "paragraphs": [
      "The Agent Workspace Template runs all night. Daily ingest, a Friday close-out, a health check every four hours. That is the right shape when you live in it. It is the wrong shape when you want to point an agent at one repo for an afternoon.",
      "Agentic Light is the same bench with the night shift removed. No scheduler, no background service, no retry queue. You start it by hand, one provider runs once in the foreground, and you watch what it does."
     ]
    },
    {
     "heading": "What the light fork is",
     "intro": "A small fork you specialize once, then run by hand:",
     "items": [
      {
       "lead": "Six roles, cut down to what you need.",
       "text": "It ships as a generic fork with architect, coder, engineering manager, curator, creative director and QA. Run one script and it becomes a specific tool: you pick the roles, the gates, and the skills the router may reach for."
      },
      {
       "lead": "Six presets to start from.",
       "text": "A web app, a CLI tool, a data pipeline, a design review, a server review and a WCAG audit. Each preset decides which roles switch on, which gates run before a pull request opens, and which skills are on the shelf. The WCAG preset runs Playwright, axe and a VPAT lint."
      },
      {
       "lead": "Four providers, one run.",
       "text": "Claude, Gemini, Codex or Ollama, in the order you set. If the first choice is missing, the launcher falls back before anything starts. Once a run starts it is never retried, and Ollama will not run a workflow that writes. A fake-binary test suite covers all of it without touching a real provider."
      },
      {
       "lead": "A second brain that knows the project.",
       "text": "Plain Markdown records with offline full-text search and optional Ollama embeddings. When you ask for it, a context packet gets prepended to the coder’s prompt. The index is disposable and rebuilds from the files, so the Markdown stays the store."
      },
      {
       "lead": "A dashboard that reads its own config.",
       "text": "A static microsite shows repo health, every preset, and which roles each one switches on. The preset and roster pages are generated from the config files, and it opens straight from a folder, with no server and no build."
      }
     ]
    },
    {
     "heading": "The UX thinking, without a night shift",
     "items": [
      {
       "lead": "Nothing runs that you did not start.",
       "text": "Every background job is a place for something to fail while you are not looking. Removing the scheduler removes that whole class of surprise."
      },
      {
       "lead": "Specialize once, commit the result.",
       "text": "Specializing writes three config files: the active roles, the gate list and the selected skills. In a fork you commit them, so the setup lives in the repo, not in anyone’s memory."
      },
      {
       "lead": "One human gate, and it does not auto-approve.",
       "text": "The gates you picked run first. Then the run stops and waits for a yes at the terminal. Only after that can anything open a pull request."
      }
     ]
    },
    {
     "paragraphs": [
      "The future of a workspace is not a grand digital mansion you maintain forever. It is a bench that sharpens its own tools and remembers everything you put down on it. The repository is private; this case study shows how I use it."
     ]
    }
   ],
   "rules": [
    "R-03",
    "R-05",
    "R-06",
    "R-07",
    "R-12"
   ],
   "secs": 263
  },
  {
   "slug": "terry-home-lab",
   "number": 5,
   "title": "Terry: Home AI Lab",
   "kind": "Home lab",
   "group": "Agents",
   "featured": false,
   "summary": "Three retired computers, one private network, and a lab that runs my AI work at home.",
   "standfirst": "Three retired computers, one private network, and a lab that runs my AI work at home.",
   "take": null,
   "year": 2026,
   "role": "Design and build",
   "status": "Ongoing",
   "stack": "Ubuntu Server · Docker Compose · a private network",
   "numbers": [
    "3 machines",
    "4 services",
    "7-step guide"
   ],
   "links": [
    {
     "label": "Build-your-own guide",
     "url": "/work/terry-home-lab/guide/"
    }
   ],
   "linksNote": "A private home network, so there’s no repository to link.",
   "plate": {
    "src": "assets/terry-home-lab.webp",
    "width": 1360,
    "height": 860,
    "alt": "The Terry home lab drawn two ways in ink and blue pencil. On the left, one sheet face-on: the server in the middle, a 2015 MacBook, an old iMac and my own computer around it inside a dashed private-network border, and a dashed Mac mini marked planned. On the right, seven numbered sheets taken apart and stacked, from 01 The machine at the bottom to 07 The backups on top.",
    "caption": "The lab taken apart. One sheet face-on, and all seven stacked.",
    "callouts": [
     {
      "x": 30,
      "y": 62,
      "text": "Three machines and a planned fourth on one private network. The Mac mini is dashed because it isn’t bought yet."
     },
     {
      "x": 37,
      "y": 13,
      "text": "Seven layers, one for each step of the guide, from the machine at the bottom to the backups on top."
     },
     {
      "x": 56,
      "y": 57,
      "text": "On the guide, the layer for the step you’re reading lifts while the others dim."
     }
    ]
   },
   "pullQuote": null,
   "sections": [
    {
     "paragraphs": [
      "I had an old Intel MacBook stuck on an operating system that modern tools had stopped supporting. The hardware was fine. The software was the problem.",
      "Terry is what I did about it. I wiped the Mac, put Ubuntu Server on it, and it became the first node in a small lab on my home network. The other nodes are a 2015 MacBook that runs the language models and an old iMac that handles search and backups. Everything talks over a private network, and none of it is open to the internet."
     ]
    },
    {
     "heading": "What it is",
     "intro": "Three machines, one job each:",
     "items": [
      {
       "lead": "The server.",
       "text": "An Ubuntu box that hosts my git server, a chat interface for local models, a design tool and a media library. New projects get mirrored to it and launched from a desktop icon."
      },
      {
       "lead": "The thinking machine.",
       "text": "A 2015 MacBook running local language models and speech-to-text, so a lot of everyday AI work never leaves the house."
      },
      {
       "lead": "The memory and the backups.",
       "text": "An old iMac that builds document search embeddings and pulls its own dated snapshots of the server every night."
      },
      {
       "lead": "A repeatable process.",
       "text": "A short skill that mirrors any repo to the lab, decides whether it is a web app or a native app, and launches it the right way. It has run two very different projects without re-inventing a step."
      }
     ]
    },
    {
     "heading": "What it actually took",
     "paragraphs": [
      "The install was the easy part. The useful part came after, when I wrote down how I deployed things. My second project, a desktop app, failed on its first push because I had cloned it shallow. That fix went into the process the same day.",
      "The same habit rebuilt my backups after the server’s disk crept up to 71 percent, with 100 GB of it one folder stored three times. The new backups keep dated copies, refuse to run when space is low, and show a warning when I log in if last night failed. One firewall rule is still blocking a second offsite copy, and this page will say so until that is fixed."
     ]
    },
    {
     "heading": "Roadmap",
     "intro": "The lab grows one node at a time. Each step has to work on its own before the next one starts.",
     "roadmap": [
      {
       "label": "Server online",
       "status": "Done",
       "detail": "An old Intel Mac running headless Ubuntu Server, with a fixed address, passwordless SSH and a private network."
      },
      {
       "label": "Local models",
       "status": "Done",
       "detail": "A 2015 MacBook serving local language models and speech-to-text to the rest of the network."
      },
      {
       "label": "Repeatable deploys and backups",
       "status": "In progress",
       "detail": "A mirror-and-launch process proven on two projects, and nightly dated backups. A firewall rule still blocks the second offsite copy."
      },
      {
       "label": "Mac mini node",
       "status": "Planned",
       "detail": "Add a Mac mini as the next node, with enough memory to run a larger local model than the lab can today."
      },
      {
       "label": "A small agent on each node",
       "status": "Planned",
       "detail": "Give every machine its own small, narrow agent setup with one job, instead of one big assistant that touches everything."
      },
      {
       "label": "A bigger local model",
       "status": "Planned",
       "detail": "Bring a stronger model onto the network so more of the daily work stays local, with a fallback model and a self-test so the lab fails safely."
      }
     ]
    },
    {
     "heading": "Build your own",
     "paragraphs": [
      "I turned the whole process into a step-by-step guide with the prompts I would give an AI assistant at each stage. It works for any old computer that can run Ubuntu Server, and you do not need to be a sysadmin."
     ],
     "cta": {
      "label": "Build your own: the step-by-step guide",
      "href": "/work/terry-home-lab/guide/"
     }
    }
   ],
   "rules": [],
   "secs": 167
  },
  {
   "slug": "ux-skill-repo",
   "number": 6,
   "title": "UX Skill Repo 1.0",
   "kind": "AI agent skills",
   "group": "Systems",
   "featured": false,
   "summary": "Twelve agent skills held to one measurable rulebook.",
   "standfirst": "Twelve AI agent skills held to one measurable rulebook, with a loop that keeps testing it against real work.",
   "take": "T-08",
   "year": 2026,
   "role": "Design and build",
   "status": "Private repo",
   "stack": "Agent skills for Claude Code and Cursor",
   "numbers": [
    "12 skills",
    "1 rulebook",
    "6 rounds"
   ],
   "links": [],
   "plate": null,
   "pullQuote": null,
   "sections": [
    {
     "paragraphs": [
      "Ask a general AI to review your interface and you get a pep talk: make it feel simpler, tighten the hierarchy, smooth out the flow. It sounds like feedback. It changes nothing, because the model has no floor to hold itself to and no way to prove its advice actually works.",
      "UX Skill Repo is the fix: twelve narrowly scoped AI agent skills (strategists, critics, writers, builders), run by one orchestrator and held to a single measurable standard instead of general-purpose opinion."
     ]
    },
    {
     "heading": "What it is",
     "intro": "One repo, twelve skills, one shared rulebook.",
     "items": [
      {
       "lead": "A shared vocabulary, not twelve opinions.",
       "text": "Craft rules live once in design-rules.md, cited by ID (R-COL-1, R-BAN-6). UX heuristics live in ux_laws.json, cited by name. No skill restates “use 4.5:1 contrast” in its own words and drifts out of sync."
      },
      {
       "lead": "Skills grouped by job, not origin.",
       "text": "Plan (ux-governance, ux-strategy), review (ui-expert, ux-black-hat), make (front-end-design, implement-design, canvas-design, brand-steward, ux-writer), and meta (orchestrator, improvement-loop, find-skills) all route through one front door."
      },
      {
       "lead": "A loop that finds its own bugs.",
       "text": "improvement-loop runs audit, execute, systematize, re-audit, escalate, and won’t advance a round unless the rulebook itself learned something. Six rounds in, it’s caught its own accent color failing contrast as text, a selection state that broke in dark mode, and a fully built page nothing on the site linked to."
      }
     ],
     "outro": "I run the skills from .agents/skills/ in Claude Code and Cursor. The repository is private; this case study covers the rules and review loop."
    },
    {
     "heading": "The UX thinking",
     "items": [
      {
       "lead": "Feedback that can’t cite a number isn’t feedback.",
       "text": "Every finding ties to a contrast ratio or a named law, so “improve the hierarchy” becomes a rule ID and a fix, not a vibe."
      },
      {
       "lead": "The rulebook only grows from evidence.",
       "text": "It started at nine color rules and six interaction rules. It’s grown because rounds kept finding real, unstaged bugs, not because someone guessed a rule might matter someday."
      },
      {
       "lead": "A clean pass that teaches nothing doesn’t count.",
       "text": "Advancing a round requires two things: no blocking findings left, and the rulebook learned something new. That forces harder test surfaces, like a data-dense ops console built specifically because a static landing page had run out of complexity to break."
      }
     ]
    },
    {
     "paragraphs": [
      "The easy version of this story stops at “I hardened my own landing page.” The harder one is proving the loop generalizes to something built without the answer already in mind, which is what that harder surface is for."
     ]
    }
   ],
   "rules": [
    "R-02",
    "R-10",
    "R-11"
   ],
   "secs": 109
  },
  {
   "slug": "brutal-ux",
   "number": 7,
   "title": "Brutal UX",
   "kind": "Design system",
   "group": "Systems",
   "featured": false,
   "summary": "Every soft-UI cue removed at once, and the trade defended in writing.",
   "standfirst": "A design system that removes every soft-UI hierarchy cue at once, and defends the trade in writing.",
   "take": "T-05",
   "year": 2026,
   "role": "Design and build",
   "status": "Live",
   "stack": "One CSS enforcement layer",
   "numbers": [
    "0 radius",
    "0 shadows",
    "0 ms easing"
   ],
   "links": [
    {
     "label": "Live system",
     "url": "https://classiccottrell.github.io/Brutal-UX/"
    },
    {
     "label": "Source",
     "url": "https://github.com/Classiccottrell/Brutal-UX"
    }
   ],
   "plate": {
    "src": "assets/brutal-ux.webp",
    "width": 1568,
    "height": 672,
    "callouts": [],
    "caption": "The manifesto and the type scale, from the live system.",
    "alt": "The Brutal UX page: the words Brutal UX and Utility is the only aesthetic in heavy monospace capitals, above three black-ruled boxes."
   },
   "pullQuote": null,
   "sections": [
    {
     "paragraphs": [
      "Most redesigns dial decoration down a little: a smaller shadow, a tighter radius, one fewer gradient. Brutal UX asks a blunter question: what’s actually load-bearing if you remove all of it at once? No rounded corners. No shadows. No gradients. No easing. No custom font.",
      "The bet is that hierarchy doesn’t disappear when you strip the decoration. It just moves, from the channel your eye scans automatically to the one you have to read."
     ]
    },
    {
     "heading": "What it is",
     "intro": "One enforcement layer, applied globally and irreversibly:",
     "items": [
      {
       "lead": "Every soft-UI cue removed at once, not dialed down.",
       "text": "Zero border-radius, zero box-shadow, zero transition duration, system monospace only, all forced with `!important` at the root so no component can quietly opt back in."
      },
      {
       "lead": "Hierarchy still exists. It just moved.",
       "text": "A five-step type scale (48/32/24/16/13px) and 2-3px black borders carry the entire structure that shadow and rounding used to carry."
      },
      {
       "lead": "Color is rationed like a budget, not a palette.",
       "text": "Red for alerts, green for live data, blue for raw hyperlinks. Never decoration, never the only signal that a state changed."
      }
     ]
    },
    {
     "heading": "The UX thinking",
     "items": [
      {
       "lead": "Removing polish doesn’t remove hierarchy, it relocates it.",
       "text": "From the pre-attentive visual channel to the semantic one. The system’s own validation pass names the trade directly: novices pay a visual-search penalty, experts get near-zero-friction spatial memory."
      },
      {
       "lead": "Instant feedback is a decision, not a missing feature.",
       "text": "Every transition and animation duration is zeroed globally. State changes land in the same frame instead of easing into existence: an anvil dropping, not a soft landing."
      },
      {
       "lead": "A brutal system still has to pass accessibility, or it’s just ugly.",
       "text": "The manifesto ships its own amendments: a loud, instant focus ring, uppercase capped at short labels only, and color always paired with text so it’s never the sole carrier of meaning."
      }
     ]
    },
    {
     "paragraphs": [
      "Most design systems soften over time. This one is the control group. Building the extreme version first makes it obvious which comfort you’re actually buying when you add rounding, shadow, or motion back in."
     ]
    }
   ],
   "rules": [
    "R-04",
    "R-08",
    "R-09"
   ],
   "secs": 89
  },
  {
   "slug": "design-system",
   "number": 8,
   "title": "Classic Cottrell Design System",
   "kind": "Design system",
   "group": "Systems",
   "featured": false,
   "summary": "Tokens, primitives and a showcase that documents itself.",
   "standfirst": "A token-driven, multi-theme design system pairing a warm editorial canvas with reusable React primitives.",
   "take": null,
   "year": 2026,
   "role": "Design and build",
   "status": "Live",
   "stack": "CSS custom properties · React 19 · Base UI",
   "numbers": [
    "1 token layer",
    "2 themes"
   ],
   "links": [
    {
     "label": "Live system",
     "url": "https://design.classiccottrell.ca"
    },
    {
     "label": "Source",
     "url": "https://github.com/Classiccottrell/ClassicCottrell_design-system"
    }
   ],
   "plate": {
    "src": "assets/design-system.webp",
    "width": 1456,
    "height": 829,
    "callouts": [],
    "caption": "The showcase renders its own tokens.",
    "alt": "The Classic Cottrell Design System home page: a large serif headline on a cream page, with a forest green button."
   },
   "pullQuote": null,
   "sections": [
    {
     "paragraphs": [
      "Every new interface started as a fresh set of decisions: which green, which radius, which type pairing, made again from scratch each time and drifting a little further from the last one. Re-theming meant hunting down hardcoded values across a dozen components.",
      "The Classic Cottrell Design System replaces that with one set of CSS custom properties for color, type, and spacing, and a library of primitives built on top of them, so re-theming is a values-only edit instead of a rewrite."
     ]
    },
    {
     "heading": "What it is",
     "intro": "One token layer, one component library, one showcase that proves both:",
     "items": [
      {
       "lead": "A warm, editorial baseline.",
       "text": "A cream canvas, a single forest-green accent, and a Rosarivo serif paired with a Red Hat Display sans, defined once as CSS variables in globals.css and mapped to light and dark themes."
      },
      {
       "lead": "Primitives, not one-off pages.",
       "text": "Button, Card, Input, Badge, and the rest live in components/ui/, built with React 19 and Base UI primitives, so every demo page (landing, form, about, gallery) assembles entirely from the same reusable set."
      },
      {
       "lead": "The showcase is the documentation.",
       "text": "The home page renders the tokens, type, and components live, so it stays in step with the code instead of drifting the way a static style guide does."
      }
     ]
    }
   ],
   "rules": [],
   "secs": 56
  },
  {
   "slug": "classiccottrell-cli",
   "number": 9,
   "title": "ClassicCottrell CLI",
   "kind": "CLI framework",
   "group": "Tools",
   "featured": false,
   "summary": "A CLI framework so every new tool starts branded, not blank.",
   "standfirst": "A reusable CLI framework so every new tool starts branded, not blank.",
   "take": null,
   "year": 2026,
   "role": "Design and build",
   "status": "Private repo",
   "stack": "Python",
   "numbers": [
    "3 bundled apps",
    "1 shipped product"
   ],
   "links": [],
   "plate": {
    "src": "assets/photo-curator-cli.webp",
    "width": 1600,
    "height": 872,
    "alt": "Product box for the Photo Curation Skill v1: a white box with a black spine, a green aperture logo, a large orange v1 with an AI-powered badge, and the line Photo Curation Skill, Provider-Neutral Real Estate Photo Selection.",
    "caption": "Photo Curator CLI, the first shipped product on the framework.",
    "callouts": []
   },
   "pullQuote": null,
   "sections": [
    {
     "paragraphs": [
      "Every new internal tool started the same way: a blank argparse script, a copy-pasted color function, a welcome message written once and never touched again. The branding lived in whichever script wrote it last.",
      "ClassicCottrell CLI is the fix: subclass a Brand, register a few commands, and every tool that ships gets the same welcome page, the same terminal styling, and the same fallback behavior for free."
     ]
    },
    {
     "heading": "What it is",
     "intro": "One framework, three fields to brand it:",
     "items": [
      {
       "lead": "Brand once, in three fields.",
       "text": "Subclass Brand with a name, tagline, and hex accent, and every command inherits a welcome page, an ASCII-rendered logo, and a branded first-run splash. No copy-paste between projects."
      },
      {
       "lead": "Terminal color that actually degrades.",
       "text": "The success/warning/error/info helpers detect truecolor, 256-color, or 16-color terminals automatically, fall back to plain text under NO_COLOR or a pipe, and never assume a capability that isn’t there."
      },
      {
       "lead": "Three bundled apps prove the framework holds up.",
       "text": "ccasset (responsive image variants and blurhash), ccsync (frontmatter validation and content indexing), and cctokens (CSS custom-property extraction) each ship in roughly 80 to 145 lines because the framework carries the shared parts."
      }
     ]
    },
    {
     "heading": "The UX thinking",
     "items": [
      {
       "lead": "A first run should look considered, not empty.",
       "text": "Every tool built on the framework gets the same branded welcome page and splash banner by default, so “we didn’t have time for onboarding” stops being the default outcome."
      },
      {
       "lead": "Degrade honestly instead of assuming a terminal.",
       "text": "Color support is detected, not assumed, so the same command reads correctly whether it’s a modern terminal, an old one, or a log file redirected to disk."
      },
      {
       "lead": "White-labeling should never require a fork.",
       "text": "Every brand token overrides through an env var prefix at runtime, so the same framework ships five differently branded tools without five copies of the code."
      }
     ]
    },
    {
     "heading": "Photo Curator CLI: a real product on the framework",
     "intro": "The framework needed proof it could carry a shipped product as well as internal tools. Photo Curator CLI is that proof:",
     "items": [
      {
       "lead": "Automated shortlisting, not manual triage.",
       "text": "Point it at a shoot folder and it scores every frame and ranks a keep/reject shortlist, so the first pass is done before you’d have finished scrubbing through the near-duplicates by eye."
      },
      {
       "lead": "Thresholds you set, not a black box.",
       "text": "Keep/reject cutoffs are configurable, so you decide how strict the pass is."
      },
      {
       "lead": "Built on the same branded shell as everything else.",
       "text": "It ships as a command-line tool on ClassicCottrell CLI, so it inherits the same welcome page, terminal styling, and fallback behavior as ccasset, ccsync, and cctokens for free."
      }
     ]
    },
    {
     "paragraphs": [
      "The first tool built on a framework proves little; the fifth is the real test. Three internal apps and one shipped product in, the pattern’s held: brand a class, register a command, ship."
     ]
    }
   ],
   "rules": [
    "R-13",
    "R-14"
   ],
   "secs": 122
  },
  {
   "slug": "creative-services",
   "number": 10,
   "title": "Creative services",
   "kind": "Campaigns and platform UI",
   "group": "Client work",
   "featured": false,
   "summary": "Six years of campaigns for adidas, the NBA, MLS and E.D. Smith, and the platform behind them.",
   "standfirst": "From 2011 to 2017 I designed cross-channel campaigns at Tagga: for adidas with the NBA, the NCAA and MLS, for E.D. Smith, and for brands like Kicking Horse Coffee and Lindt. Then I led the UI of the customer data platform they all fed.",
   "take": null,
   "year": "2011–2017",
   "role": "Lead design, then UI/UX lead",
   "status": "Shipped",
   "stack": "Campaign sites · Social · In-store print · SMS",
   "numbers": [
    "6 years",
    "14 E.D. Smith campaigns",
    "2 MLS seasons"
   ],
   "links": [],
   "linksNote": "Sites retired with the campaigns",
   "plate": {
    "src": "assets/creative-services.webp",
    "width": 1360,
    "height": 726,
    "alt": "A grid of nine campaign graphics. Top row: an adidas and UCLA stadium video board that reads Win a VIP game experience, March to March, text ucla to 47170 to enter; an NBA Store banner with three swingman jerseys and the headline How Swingman are you?; a Mississippi State graphic that reads Win Bulldogs home game gear. Middle row: three MLS graphics offering a VIP game experience, for the LA Galaxy, Seattle Sounders FC and the Philadelphia Union, each with a player. Bottom row: E.D. Smith’s #SummerFun key visual of a girl in sunglasses, a Pack a Lunch with Triple Fruits graphic offering cash prizes, and a Kicking Horse Coffee graphic offering a year of free ground coffee.",
    "caption": "Campaign work for adidas with the NCAA, the NBA and MLS, for E.D. Smith and for Kicking Horse Coffee.",
    "callouts": [
     {
      "x": 29.5,
      "y": 5.5,
      "text": "adidas and the NCAA: stadium video boards asked fans to text a keyword to a short code, and the reply was a link to a mobile entry page."
     },
     {
      "x": 52,
      "y": 4.5,
      "text": "adidas and the NBA: *How Swingman are you?*, a video contest on Instagram and Vine for two tickets to the NBA Finals."
     },
     {
      "x": 16,
      "y": 38.5,
      "text": "adidas and MLS: two seasons of VIP game experiences, entered from store displays, social posts and team takeover sites."
     },
     {
      "x": 29,
      "y": 72.5,
      "text": "E.D. Smith: 14 seasonal campaigns over three years, under TasteCreator, the community we built for the brand."
     }
    ]
   },
   "pullQuote": "When we disagreed on a flow, I built each version, sometimes as a video, so everyone could see it work before we chose.",
   "sections": [
    {
     "paragraphs": [
      "Tagga was a small team running cross-channel campaigns for national and international brands. Past adidas and E.D. Smith, the list ran from Kicking Horse Coffee, Lindt and Sun-Maid to Gordmans, Vita Foods and Banamex.",
      "Under the creative, every campaign had the same job: turn someone in a store, a stadium or a feed into a profile the brand could use. In my last two years I moved onto the platform that did that, as its UI/UX lead."
     ]
    },
    {
     "heading": "The campaigns",
     "intro": "The biggest of them:",
     "items": [
      {
       "lead": "adidas: engaged fans.",
       "text": "adidas wanted to find the people who bought team gear and talked about it, and group them with their teams, online and off. Retailers and teams promoted photo and video contests on their own social channels, with VIP experiences, weekly ticket giveaways and signed merchandise as prizes."
      },
      {
       "lead": "#NBASwingman.",
       "text": "To find the real market for the swingman jersey, fans filmed *How Swingman are you?* videos and posted them on Instagram or Vine with the campaign hashtag. The prize was two tickets to the NBA Finals."
      },
      {
       "lead": "NCAA football and basketball.",
       "text": "Event campaigns. I designed for jumbotrons and stadium video boards that asked fans to text a keyword to a short code. The reply was a link to a mobile entry page."
      },
      {
       "lead": "MLS.",
       "text": "To help MLS compete with the bigger U.S. leagues, adidas wanted to know who its fans were. Over two seasons we ran in-store signings and displays, social posts and photo-contest sites for VIP game experiences."
      },
      {
       "lead": "E.D. Smith: TasteCreator.",
       "text": "The Canadian brand, then 133 years old, had an out-of-date website and no social presence. Over three years we built TasteCreator, an online community that became the new face of the brand, with new social channels, a new website and 14 seasonal campaigns aimed at a younger audience."
      }
     ],
     "image": {
      "src": "assets/creative-services-print.webp",
      "width": 1100,
      "height": 601,
      "alt": "Three MLS posters for stores, side by side, for Sporting Kansas City, Seattle Sounders FC and the Philadelphia Union. Each shows a player above the line Win a VIP game experience, a QR code, a keyword to text to 82442, and the prizes: weekly ticket giveaways and a grand prize of game tickets, a gift card, pre-game field access and a post-game meet and greet.",
      "caption": "In store for MLS: a stanchion card, a four-way banner and an H-frame panel, each with its own keyword and QR code."
     }
    },
    {
     "heading": "How a campaign worked",
     "paragraphs": [
      "Every campaign ran on one flow. Each channel had its own URL, keyword or hashtag, from a store stand or a stadium screen to a tweet or an email banner. They all led to one responsive landing page and one entry form, often with social sign-in to make entering easier.",
      "Entering always paid something back: exclusive content, a coupon or a store locator. Then the platform mapped and grouped the people behind the entries into profiles the brand could use.",
      "We also made the content calendars and collateral that teams, players and retailers used to keep each campaign going."
     ],
     "image": {
      "src": "assets/creative-services-flow.webp",
      "width": 900,
      "height": 517,
      "alt": "A wireframe flow. Online channels (social media, desktop, web and email banners, Google) and in-store channels (in-store stands and in-stadium screens, with SMS and QR codes) all point to one responsive landing page with an entry form. It leads to a thank-you page with a coupon code, then to a store locator and a social takeover page, with Facebook and Twitter share links looping back to the form.",
      "caption": "The campaign flow: every channel, online or in store, led to one entry form, then a coupon, a store locator or exclusive content."
     }
    },
    {
     "heading": "The platform",
     "paragraphs": [
      "All those entries fed Tagga’s own software. When I started it was a white-label SMS and mobile-site platform. It grew into a cross-channel campaign reporting tool, then a customer data platform that turned raw data from campaigns, APIs, file uploads and point-of-sale systems into customer profiles.",
      "As UI/UX lead I worked with the product designer and the CTO. I started on paper, sketching layouts and motion from the user stories, and took the sketches to the front-end developer before the whole team reviewed them. When we disagreed on a flow, I built each version, sometimes as a video, so everyone could see it work before we chose. The last step was a working prototype in Adobe XD for the front-end developer."
     ],
     "image": {
      "src": "assets/creative-services-sketches.webp",
      "width": 1100,
      "height": 750,
      "alt": "Pencil sketches of interface layouts and a flow diagram on sheets of paper, on a desk in front of a laptop, with a purple ruler, markers and pencils.",
      "caption": "Paper first, before anything went on screen."
     }
    },
    {
     "heading": "The segment page",
     "paragraphs": [
      "The segment page holds the groups of customers a brand cares about, like people who abandon their carts. It had to bend with the roadmap as the company grew and clients asked for more.",
      "My first version was one long list. That broke when bigger clients had hundreds of segments. I tried two fixes: the page split between the list and segment groups, and folders in a sidebar the client could sort segments into. The sidebar won.",
      "Later the detail panel’s tabs were hard to read, and information disappeared as you switched between them. I replaced the tabs with an accordion and kept a summary at the top that stays put, whichever section is open."
     ],
     "image": {
      "src": "assets/creative-services-segments.webp",
      "width": 1100,
      "height": 1143,
      "alt": "Two versions of the My Segments page. The first is a single list of three segments with profile counts and who created them. The final one adds a sidebar of segment folders on the left and a Segment Info panel on the right with the profile count, export and edit buttons, and collapsible sections for rules, snapshots and exports.",
      "caption": "The segment page, first and final: one long list, then folders in a sidebar and a summary panel."
     }
    },
    {
     "heading": "What it actually took",
     "paragraphs": [
      "A small team doing everything. On most campaigns I was lead designer, front-end developer, UX and QA at once: the key visuals, the in-store print, the social posts, the responsive entry site, and the testing before it went live.",
      "Over three years of E.D. Smith campaigns the team went from five people to two, which put the client relationship and the creative in my hands. For the Triple Fruits back-to-school campaign I worked with the recipe photography team on the key photo, directing how the items were laid out.",
      "Before Tagga I spent ten years in print, making signs and running large-format printers and presses."
     ]
    }
   ],
   "rules": [],
   "secs": 251
  }
 ],
 "essays": [
  {
   "slug": "i-dont-start-with-a-blank-canvas",
   "number": 7,
   "title": "I Don't Start with a Blank Canvas Anymore",
   "subtitle": "A pencil sketch, a phone photo, and a conversation with an agent.",
   "date": "2026-11-24",
   "url": "https://classiccottrell.substack.com/p/i-dont-start-with-a-blank-canvas",
   "image": "assets/essay-i-dont-start-with-a-blank-canvas.webp",
   "width": 640,
   "height": 480,
   "secs": 127
  },
  {
   "slug": "emerging-agentic-workflows-in-enterprise",
   "number": 6,
   "title": "Emerging Agentic Workflows in Enterprise Software",
   "subtitle": "Architectural Patterns, Governance, and Design System Integration",
   "date": "2026-11-09",
   "url": "https://classiccottrell.substack.com/p/emerging-agentic-workflows-in-enterprise",
   "image": "assets/essay-emerging-agentic-workflows-in-enterprise.webp",
   "width": 640,
   "height": 480,
   "secs": 230
  },
  {
   "slug": "self-hosting-and-homelab-field-notes",
   "number": 5,
   "title": "Self-Hosting & Homelab Field Notes",
   "subtitle": "Notes from turning retired computers into a home AI lab.",
   "date": "2026-10-11",
   "url": "https://classiccottrell.substack.com/p/self-hosting-and-homelab-field-notes",
   "image": "assets/essay-self-hosting-and-homelab-field-notes.webp",
   "width": 640,
   "height": 480,
   "secs": 334
  },
  {
   "slug": "the-last-20",
   "number": 4,
   "title": "The Last 20%",
   "subtitle": "Where AI prototyping stops saving time.",
   "date": "2026-09-24",
   "url": "https://classiccottrell.substack.com/p/the-last-20",
   "image": "assets/essay-the-last-20.webp",
   "width": 640,
   "height": 480,
   "secs": 202
  },
  {
   "slug": "a-final-love-letter-to-my-dying-ai",
   "number": 3,
   "title": "A Final Love Letter to My Dying AI",
   "subtitle": "Inspiring GPT with a Mark Twain quote",
   "date": "2026-08-18",
   "url": "https://classiccottrell.substack.com/p/a-final-love-letter-to-my-dying-ai",
   "image": "assets/essay-a-final-love-letter-to-my-dying-ai.webp",
   "width": 640,
   "height": 480,
   "secs": 41
  },
  {
   "slug": "built-to-break-a-lifelong-education",
   "number": 2,
   "title": "Built to Break: A Lifelong Education",
   "subtitle": "How a childhood urge to destroy things built a career in multimodal design.",
   "date": "2026-07-01",
   "url": "https://classiccottrell.substack.com/p/built-to-break-a-lifelong-education",
   "image": "assets/essay-built-to-break-a-lifelong-education.webp",
   "width": 640,
   "height": 480,
   "secs": 82
  },
  {
   "slug": "the-disposable-architecture-of-tomorrow",
   "number": 1,
   "title": "The Disposable Architecture of Tomorrow",
   "subtitle": "What a roll of packing tape tells us about the future of AI.",
   "date": "2026-06-18",
   "url": "https://classiccottrell.substack.com/p/the-disposable-architecture-of-tomorrow",
   "image": "assets/essay-the-disposable-architecture-of-tomorrow.webp",
   "width": 640,
   "height": 480,
   "secs": 109
  }
 ],
 "writingIntro": "Essays on design, AI, and the occasional roll of packing tape.",
 "subscribe": "https://classiccottrell.substack.com/subscribe",
 "guides": [
  {
   "slug": "guide-home-lab",
   "title": "Build a home AI lab from a retired computer",
   "summary": "A step-by-step guide to turning a retired computer into a home AI lab, with the prompts to give your AI assistant at each of seven stages.",
   "url": "https://classiccottrell.ca/work/terry-home-lab/guide/",
   "updated": "2026-10-09",
   "project": "terry-home-lab",
   "image": "assets/terry-home-lab.webp",
   "width": 1360,
   "height": 860,
   "secs": 324
  },
  {
   "slug": "guide-arcade",
   "title": "Build a small browser arcade with AI",
   "summary": "A practical guide to making one playable pixel-art loop, reviewing the assets at game size, and embedding it in an existing website.",
   "url": "https://classiccottrell.ca/how-to/build-a-browser-arcade/",
   "updated": "2026-11-15",
   "project": null,
   "image": "assets/arcade-title-card.webp",
   "width": 960,
   "height": 360,
   "secs": 557
  }
 ],
 "takes": [
  {
   "id": "T-01",
   "slug": "go-home-on-time",
   "heat": 3,
   "text": "Enterprise users don’t want delight. They want to go home on time.",
   "receipt": "Seven years designing enterprise IT software. Brutal UX zeroes every transition so state changes land in the same frame.",
   "sources": [
    {
     "label": "Brutal UX",
     "href": "/work/brutal-ux/"
    }
   ],
   "secs": 8
  },
  {
   "id": "T-02",
   "slug": "mood-board",
   "heat": 2,
   "text": "A design system is a mood board until a script can fail it.",
   "receipt": "linefield’s build refuses to run when the manifest, the pieces and the README disagree, and its control audit fails anything that reads a value without changing a pixel.",
   "sources": [
    {
     "label": "linefield",
     "href": "/work/linefield/"
    }
   ],
   "secs": 11
  },
  {
   "id": "T-03",
   "slug": "the-last-20",
   "heat": 2,
   "text": "AI gets you to 80% by lunch. The last 20% is still the job.",
   "receipt": "My essay *The Last 20%* is about exactly where AI prototyping stops saving time.",
   "sources": [
    {
     "label": "The Last 20%",
     "href": "https://classiccottrell.substack.com/p/the-last-20"
    }
   ],
   "secs": 7
  },
  {
   "id": "T-04",
   "slug": "liability-with-a-cover-page",
   "heat": 2,
   "text": "An accessibility report nobody can find is a liability with a cover page.",
   "receipt": "VPAT Vault exists so evidence moves into the report instead of ending up in a silo.",
   "sources": [
    {
     "label": "VPAT Vault",
     "href": "/work/vpat-vault/"
    }
   ],
   "secs": 8
  },
  {
   "id": "T-05",
   "slug": "decoration",
   "heat": 2,
   "text": "Decoration is where hierarchy goes to hide.",
   "receipt": "Brutal UX strips every radius, shadow and easing at once. The hierarchy survives. It moves from the channel you scan to the one you read.",
   "sources": [
    {
     "label": "Brutal UX",
     "href": "/work/brutal-ux/"
    }
   ],
   "secs": 8
  },
  {
   "id": "T-06",
   "slug": "disposable",
   "heat": 1,
   "text": "Software should be disposable. Your data shouldn’t be.",
   "receipt": "*The Disposable Architecture of Tomorrow*, plus Vault Brain, a second brain in plain Markdown, so the knowledge walks with me when the tools don’t.",
   "sources": [
    {
     "label": "The Disposable Architecture of Tomorrow",
     "href": "https://classiccottrell.substack.com/p/the-disposable-architecture-of-tomorrow"
    },
    {
     "label": "The Agent Bench",
     "href": "/work/agent-bench/"
    }
   ],
   "secs": 8
  },
  {
   "id": "T-07",
   "slug": "dead-controls",
   "heat": 3,
   "text": "Dead controls do more damage than dark patterns, because nobody goes looking for them.",
   "receipt": "Twice, a linefield control shipped that read its value and changed nothing, and a human review passed it both times. My old portfolio had one too: a menu button that did nothing above 768 px.",
   "sources": [
    {
     "label": "linefield",
     "href": "/work/linefield/"
    }
   ],
   "secs": 13
  },
  {
   "id": "T-08",
   "slug": "cite-a-number",
   "heat": 3,
   "text": "A design review that can’t cite a number is an opinion with a calendar invite.",
   "receipt": "UX Skill Repo ties every finding to a contrast ratio or a named law, so “improve the hierarchy” becomes a rule ID and a fix.",
   "sources": [
    {
     "label": "UX Skill Repo",
     "href": "/work/ux-skill-repo/"
    }
   ],
   "secs": 10
  },
  {
   "id": "T-09",
   "slug": "status-page",
   "heat": 2,
   "text": "Background automation without a status page is a haunting.",
   "receipt": "The Agent Workspace Template checks its own health every four hours and says what broke before I notice. Agentic Light goes further: nothing runs that I didn’t start.",
   "sources": [
    {
     "label": "The Agent Bench",
     "href": "/work/agent-bench/"
    }
   ],
   "secs": 10
  },
  {
   "id": "T-10",
   "slug": "extreme-version",
   "heat": 1,
   "text": "Build the extreme version first. Then buy back only the comfort you can justify.",
   "receipt": "Brutal UX is my control group. Once everything is gone, every radius and shadow added back has to earn its place.",
   "sources": [
    {
     "label": "Brutal UX",
     "href": "/work/brutal-ux/"
    }
   ],
   "secs": 9
  },
  {
   "id": "T-11",
   "slug": "captions-and-numbers",
   "heat": 2,
   "text": "Hiring managers don’t read case studies. They read captions and numbers.",
   "receipt": "So the screenshots on this site carry numbered callouts, and every case study opens with a title block.",
   "sources": [
    {
     "label": "Work",
     "href": "/work/"
    }
   ],
   "secs": 8
  },
  {
   "id": "T-12",
   "slug": "breaking-things",
   "heat": 1,
   "text": "Breaking things is a design method. You don’t grow out of it.",
   "receipt": "*Built to Break*: how a childhood urge to destroy things built a career in multimodal design.",
   "sources": [
    {
     "label": "Built to Break",
     "href": "https://classiccottrell.substack.com/p/built-to-break-a-lifelong-education"
    }
   ],
   "secs": 7
  }
 ],
 "rules": [
  {
   "id": "R-01",
   "text": "Brightness comes from lines crossing, not from colour.",
   "source": "linefield",
   "href": "/work/linefield/",
   "secs": 5
  },
  {
   "id": "R-02",
   "text": "Feedback that can’t cite a number isn’t feedback.",
   "source": "UX Skill Repo",
   "href": "/work/ux-skill-repo/",
   "secs": 5
  },
  {
   "id": "R-03",
   "text": "Boring formats win.",
   "source": "The Agent Bench",
   "href": "/work/agent-bench/",
   "secs": 5
  },
  {
   "id": "R-04",
   "text": "A brutal system still has to pass accessibility, or it’s just ugly.",
   "source": "Brutal UX",
   "href": "/work/brutal-ux/",
   "secs": 5
  },
  {
   "id": "R-05",
   "text": "Nothing runs that you did not start.",
   "source": "Agentic Light",
   "href": "/work/agent-bench/",
   "secs": 5
  },
  {
   "id": "R-06",
   "text": "One owner per layer.",
   "source": "The Agent Bench",
   "href": "/work/agent-bench/",
   "secs": 5
  },
  {
   "id": "R-07",
   "text": "The system reports its own health.",
   "source": "The Agent Bench",
   "href": "/work/agent-bench/",
   "secs": 5
  },
  {
   "id": "R-08",
   "text": "Removing polish doesn’t remove hierarchy, it relocates it.",
   "source": "Brutal UX",
   "href": "/work/brutal-ux/",
   "secs": 5
  },
  {
   "id": "R-09",
   "text": "Instant feedback is a decision, not a missing feature.",
   "source": "Brutal UX",
   "href": "/work/brutal-ux/",
   "secs": 5
  },
  {
   "id": "R-10",
   "text": "A clean pass that teaches nothing doesn’t count.",
   "source": "UX Skill Repo",
   "href": "/work/ux-skill-repo/",
   "secs": 5
  },
  {
   "id": "R-11",
   "text": "The rulebook only grows from evidence.",
   "source": "UX Skill Repo",
   "href": "/work/ux-skill-repo/",
   "secs": 5
  },
  {
   "id": "R-12",
   "text": "Specialize once, commit the result.",
   "source": "Agentic Light",
   "href": "/work/agent-bench/",
   "secs": 5
  },
  {
   "id": "R-13",
   "text": "A first run should look considered, not empty.",
   "source": "ClassicCottrell CLI",
   "href": "/work/classiccottrell-cli/",
   "secs": 5
  },
  {
   "id": "R-14",
   "text": "Degrade honestly instead of assuming a terminal.",
   "source": "ClassicCottrell CLI",
   "href": "/work/classiccottrell-cli/",
   "secs": 5
  }
 ],
 "drawingsIntro": "Ink portraits of characters who stuck with me. One film, one face, one line of dialogue.",
 "drawings": [
  {
   "slug": "travis",
   "character": "Travis Bickle",
   "film": "Taxi Driver",
   "year": 1976,
   "director": "Martin Scorsese",
   "actor": "Robert De Niro",
   "quote": "You talkin’ to me?",
   "ground": "white",
   "alt": "Ink drawing of Travis Bickle from Taxi Driver in profile, with a mohawk and an army jacket, in solid black on white.",
   "width": 1100,
   "height": 1206,
   "src": "assets/travis.webp",
   "secs": 15
  },
  {
   "slug": "kurtz",
   "character": "Colonel Kurtz",
   "film": "Apocalypse Now",
   "year": 1979,
   "director": "Francis Ford Coppola",
   "actor": "Marlon Brando",
   "quote": "I’ve seen horrors. Horrors that you have seen. But you have no right to call me a murderer, you have a right to kill me.",
   "ground": "black",
   "alt": "Ink drawing of Colonel Kurtz from Apocalypse Now, white on black: a shaved head with the eyes lost in shadow, and dog tags on a chain at his collar.",
   "width": 1100,
   "height": 1040,
   "src": "assets/kurtz.webp",
   "secs": 15
  },
  {
   "slug": "coach",
   "character": "Coach",
   "film": "The Gentlemen",
   "year": 2019,
   "director": "Guy Ritchie",
   "actor": "Colin Farrell",
   "quote": "You’re embarrassing yourself here lads. Kids stab, girls shoot, boys punch. Grown-ups fight with their heads. That’s where the real battle is up here, in the gray. Now, wake up, lads. Life’s quick. You’re slow. Life’s hard on a bone top.",
   "ground": "white",
   "alt": "Ink drawing of Coach from The Gentlemen in a flat cap and glasses, one hand raised to his face, wearing a plaid track jacket.",
   "width": 1100,
   "height": 1161,
   "src": "assets/coach.webp",
   "secs": 15
  }
 ],
 "sketchbook": {
  "heading": "From the sketchbook",
  "intro": "Quicker than the portraits above: whoever showed up on the page.",
  "sketches": [
   {
    "src": "assets/sketch-face.webp",
    "width": 680,
    "height": 802,
    "alt": "Ink sketch of a man's head and shoulders: tall swept-up hair, a long plain face with dot eyes, and a dark open collar.",
    "caption": "A face, mostly hair.",
    "slug": "sketch-face",
    "secs": 8
   },
   {
    "src": "assets/sketch-figure.webp",
    "width": 680,
    "height": 793,
    "alt": "Ink sketch of a long-haired person hunched in an office chair, typing on a laptop at a desk.",
    "caption": "Hunched over a laptop.",
    "slug": "sketch-figure",
    "secs": 8
   }
  ]
 }
};
function md(s) { // *em*, `code` and [links](url) to safe HTML; /work/<slug>/ becomes an in-page link
  return String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${ccHref(u)}">${t}</a>`)
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}
function ccHref(u) {
  const m = /^\/work\/([a-z0-9-]+)\/$/.exec(u);
  return m ? '#' + m[1] : u === '/work/' ? '#work' : u.startsWith('/') ? 'https://classiccottrell.ca' + u : u;
}
function caseHTML(p) { // the full case study as plain semantic HTML; each page styles it
  const fig = (i) => i ? `<figure><img src="${i.src}" width="${i.width}" height="${i.height}" alt="${md(i.alt)}" loading="lazy">${i.caption ? `<figcaption>${md(i.caption)}</figcaption>` : ''}</figure>` : '';
  const ps = (a) => (a || []).map((t) => `<p>${md(t)}</p>`).join('');
  return p.sections.map((s) => `<section>${s.heading ? `<h3>${md(s.heading)}</h3>` : ''}${s.intro ? `<p>${md(s.intro)}</p>` : ''}${ps(s.paragraphs)}${
    s.items ? `<ul class="items">${s.items.map((i) => `<li><strong>${md(i.lead)}</strong> ${md(i.text)}</li>`).join('')}</ul>` : ''}${
    s.roadmap ? `<ol class="roadmap">${s.roadmap.map((r) => `<li><strong>${md(r.label)}</strong> <span class="state">${md(r.status)}</span><p>${md(r.detail)}</p></li>`).join('')}</ol>` : ''}${
    s.outro ? `<p>${md(s.outro)}</p>` : ''}${fig(s.image)}${s.cta ? `<p><a href="${ccHref(s.cta.href)}">${md(s.cta.label)}</a></p>` : ''}</section>`).join('');
}
