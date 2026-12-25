/*
  tree.js — everything the page says lives in this file.

  You can edit any text here without touching app.js. Two kinds of entries
  sit in `nodes`, each under an id (lowercase letters, numbers and hyphens,
  because the id also shows in the page's address, e.g. page.html#flare):

  1. A QUESTION
     "some-id": {
       question: "What the learner is asked.",
       note: "Optional small print under the question.",
       tip:  "Optional 'negative vs scan' box, for when the negative and the
              scan disagree.",
       answers: [
         { label: "What the button says", next: "id-of-the-next-entry" },
         // optional: sketch: "blur" shows a little picture on the button
       ]
     }

  2. A RESULT (an endpoint)
     "some-id": {
       result: "Name of the cause",
       kind: "cause" | "maybe" | "info",
             // cause = one likely cause
             // maybe = still ambiguous: lists candidates and narrowing questions
             // info  = not really a fault (normal, or out of scope)
       explain:    "What happened, in plain words.",
       spot:       "How to spot it yourself next time (the key lesson).",
       candidates: ["For 'maybe' results: the possible causes"],
       narrow:     ["For 'maybe' results: questions that narrow it down"],
       fix:        "How to avoid or fix it.",
       related:    [ { label: "Button text", next: "another-id" } ],
       youtube_id: ""   // paste the video ID (or the whole YouTube link) here
     }

  The same result can be reached from several questions (lens flare is), so
  one video covers every route to it.
*/

window.FILM_TREE = {

  site: {
    title: "Why didn't my film photo come out?",
    byline: "A troubleshooting guide by Ryan Jacobs",
    homeLabel: "ryanjacobsphoto.com",
    homeUrl: "https://ryanjacobsphoto.com"
  },

  start: "start",

  nodes: {

    /* ---------- The opening questions ---------- */

    "start": {
      question: "Let's start with the negative. Hold the strip up to a window or a lamp. Can you see the problem on the negative itself?",
      note: "The negatives are the strips of film the lab gives back, often in a plastic sleeve. They're the original; the scan is a copy, and scanners make mistakes of their own.",
      answers: [
        { label: "Yes, it's on the negative (or I can't tell)", next: "symptom" },
        { label: "No, the negative looks fine. Only the scan looks wrong", next: "scan" },
        { label: "I don't have the negatives, only the scans", next: "no-negatives" }
      ]
    },

    "no-negatives": {
      result: "Get your negatives if you can",
      kind: "info",
      explain: "You can work out many problems from the scans alone, but the negative is the honest witness. Scanners brighten, darken and recolor pictures on their own, and some clues, like the printing along the film's edge, only show on the film.",
      spot: "Ask the lab whether they kept your negatives; many will send them back if you ask. From now on, ask for them back with every roll.",
      fix: "Meanwhile, you can photograph the strip against a bright window with your phone. Or carry on with just the scan and answer as best you can.",
      related: [{ label: "Keep going with just the scan", next: "symptom" }],
      youtube_id: ""
    },

    "symptom": {
      question: "What does the problem photo look like? Pick the closest match.",
      note: "If more than one fits, start with the one that bothers you most. You can always come back and try another.",
      answers: [
        { label: "The frame is blank: no picture at all, or the lab skipped it", next: "blank", sketch: "blank" },
        { label: "There's a picture, but it's too dark or too washed out", next: "exposure", sketch: "exposure" },
        { label: "It's blurry, smeared or soft", next: "blur", sketch: "blur" },
        { label: "There are bright glows, streaks or a hazy veil", next: "fog", sketch: "fog" },
        { label: "There are lines, specks, spots or odd marks", next: "marks", sketch: "marks" },
        { label: "The colors or the contrast look wrong", next: "color", sketch: "color" },
        { label: "Double images, overlapping frames, or the framing is off", next: "framing", sketch: "framing" },
        { label: "Part of the frame is dark: a band, a corner or a blob", next: "partial", sketch: "partial" }
      ]
    },

    /* ---------- Blank frames ---------- */

    "blank": {
      question: "Look at the blank frame on the negative. Is it clear (you can see through it) or solid black?",
      tip: "Negatives are reversed. A clear frame got no light, and scans as pure black. A solid black frame got far too much light, and scans as pure white. Labs often skip blank frames, so check the strip itself.",
      answers: [
        { label: "It's clear, like clear plastic", next: "blank-markings" },
        { label: "It's solid black", next: "blank-black" }
      ]
    },

    "blank-markings": {
      question: "Look along the film's edges, by the sprocket holes. Can you see printed frame numbers and the film's name?",
      note: "The factory prints these on every roll. They appear when the film is developed, whatever happened in the camera.",
      answers: [
        { label: "No, the whole strip is clear, edges too", next: "dev-failure" },
        { label: "Yes, the printing is there", next: "blank-howmany" }
      ]
    },

    "dev-failure": {
      result: "The film wasn't developed properly",
      kind: "maybe",
      explain: "No edge printing means the chemistry never did its job. Nothing that happens inside a camera can erase the edge printing, so your camera isn't to blame for this one.",
      spot: "Clear film with no edge printing always points to development. Clear frames with the printing still there point to the camera.",
      candidates: [
        "Fixer poured in before the developer (home developing)",
        "Developer worn out, too diluted, or skipped",
        "Black-and-white film run through the color (C-41) process, or the reverse"
      ],
      narrow: [
        "Who developed it, a lab or you?",
        "What film was it? The name is on the canister.",
        "If you developed it, what order did the chemicals go in?"
      ],
      fix: "At home, label your bottles and line them up in order before you start. With a lab, show them the strip, since this is on their side.",
      youtube_id: ""
    },

    "blank-howmany": {
      question: "Is every frame on the roll clear, or only some?",
      answers: [
        { label: "Every frame", next: "never-exposed" },
        { label: "Only some frames", next: "blank-pattern" }
      ]
    },

    "never-exposed": {
      result: "The roll never got any light",
      kind: "maybe",
      explain: "The film developed fine, but no light ever came through the lens.",
      spot: "After loading, gently turn the rewind crank until it feels snug, then watch it turn each time you wind on. If it doesn't turn, the film isn't moving.",
      candidates: [
        "The film never caught on the take-up spool, so it never moved (the most common cause)",
        "The shutter never fired: a dead battery in an electronic camera, or a broken shutter",
        "The lens cap was left on a rangefinder or point-and-shoot (on an SLR you'd have seen black in the viewfinder)",
        "An unshot roll was sent to the lab by mistake"
      ],
      narrow: [
        "When you wound on, did the rewind knob turn too?",
        "Did the frame counter go past 36, or stop early?",
        "When you rewound, did it feel loose, or take only a few turns?",
        "With the back open and no film inside, can you see the shutter open when you fire?"
      ],
      fix: "Push the film's leader firmly into the take-up spool, close the back and fire two blank frames while watching the rewind knob turn. If the shutter is the problem, have it serviced.",
      youtube_id: ""
    },

    "blank-pattern": {
      question: "Do the blank frames have something in common?",
      note: "Think back to the light, your settings, and whether you used flash.",
      answers: [
        { label: "They were night or very dim scenes", next: "extreme-under" },
        { label: "They were taken at the same shutter speed, often the fastest", next: "shutter-some-speeds" },
        { label: "No pattern I can see", next: "random-blank" }
      ]
    },

    "extreme-under": {
      result: "Far too little light",
      kind: "cause",
      explain: "Some light reached the film, just nowhere near enough for a picture to build up.",
      spot: "Hold the frame up to a bright light. A faint ghost of the scene means the shot was badly underexposed rather than never exposed at all.",
      fix: "In dim light, use a slower shutter speed with a tripod, a wider aperture, faster film, or flash.",
      related: [{ label: "More on photos that came out too dark", next: "exposure" }],
      youtube_id: ""
    },

    "shutter-some-speeds": {
      result: "The shutter fails at some speeds",
      kind: "cause",
      explain: "An old shutter can stop opening at certain speeds, often the fastest ones, while working fine at others.",
      spot: "Open the empty camera, point it at a window and fire at each speed. You should see a flash of light through the shutter every time. A speed that shows nothing is the culprit.",
      fix: "Avoid that speed for now, and have the shutter serviced.",
      youtube_id: ""
    },

    "random-blank": {
      result: "A few random frames with no picture",
      kind: "maybe",
      explain: "A handful of clear frames scattered through an otherwise good roll.",
      spot: "Listen to the shutter. A shot that sounds different, quieter or sluggish usually didn't expose properly. And on a camera where you don't look through the lens, check the cap before every shot.",
      candidates: [
        "Lens cap left on (common with rangefinders and point-and-shoots)",
        "Battery dying partway through the roll",
        "Shutter sticking now and then",
        "Shutter fired by accident, in a bag or with the cap on"
      ],
      narrow: [
        "What kind of camera is it?",
        "Did any of those shots sound different when you took them?"
      ],
      fix: "Keep the lens cap in a pocket or on a leash, and carry a spare battery.",
      youtube_id: ""
    },

    "blank-black": {
      question: "Is the black only inside the picture area, or does it spread into the edges and sprocket holes?",
      note: "Light from the lens can only reach the picture area. If the edges are black too, light got onto the film some other way.",
      answers: [
        { label: "The edges and sprocket holes are black too", next: "blank-black-howmuch" },
        { label: "Only the picture area. The gaps between frames are clear", next: "massive-over" }
      ]
    },

    "blank-black-howmuch": {
      question: "How much of the roll looks like this?",
      answers: [
        { label: "The whole roll", next: "fogged-roll" },
        { label: "A run of frames, worst at one end", next: "back-opened" }
      ]
    },

    "fogged-roll": {
      result: "The whole roll was hit by light",
      kind: "maybe",
      explain: "The film was exposed to light outside the camera, so every frame and the edges went black.",
      spot: "Black that reaches right into the sprocket holes always means stray light, never a camera setting.",
      candidates: [
        "The camera back was opened before rewinding",
        "The film was pulled out of its canister in the light",
        "A light leak at the lab or in the darkroom"
      ],
      narrow: [
        "Did the back open before you rewound, even for a second?",
        "Did the film end up fully back inside the canister?",
        "Who developed it?"
      ],
      fix: "Always rewind before opening the back. If you're not sure it's rewound, keep cranking until you feel the film go slack.",
      youtube_id: ""
    },

    "back-opened": {
      result: "The back was opened partway through the roll",
      kind: "cause",
      explain: "Opening the back floods the film outside the canister with light. The frames in the camera and on the outside of the take-up spool are ruined. Earlier frames, wrapped deeper, may only have fogged edges.",
      spot: "The damage is worst at one end of the strip and fades as you go, and the fog reaches into the sprocket holes.",
      fix: "Never open the back until the film is rewound. On some cameras, pulling up the rewind knob opens the back, so leave it alone mid-roll.",
      youtube_id: ""
    },

    "massive-over": {
      result: "Far too much light",
      kind: "maybe",
      explain: "The light came through the lens (the gaps between frames are clear), but far too much of it.",
      spot: "Black inside the frame with clear gaps between frames means the extra light came through the lens: a setting or the shutter, not a leak.",
      candidates: [
        "The shutter stuck open, or was left on B (bulb)",
        "A very slow shutter speed in bright light",
        "The camera set to a film speed (ISO) far lower than the film's"
      ],
      narrow: [
        "Under a bright light, can you see a faint image in the black?",
        "What was the shutter speed dial set to?",
        "What ISO was the camera set to, and what does the film box say?"
      ],
      fix: "Check the shutter speed and ISO before you shoot, and watch out for the B setting on the dial.",
      related: [{ label: "More on photos that came out too light", next: "exposure" }],
      youtube_id: ""
    },

    /* ---------- Too dark or too light ---------- */

    "exposure": {
      question: "Compare the problem frame on the negative with a frame that came out well. Is it thin or dense?",
      tip: "Negatives flip the picture. A thin negative scans dark and muddy; a dense one scans bright and washed out. Scanners often try to correct this on their own, so the negative tells the truth.",
      answers: [
        { label: "Thin: pale, very see-through, little detail in the shadows", next: "exp-thin" },
        { label: "Dense: dark and hard to see through", next: "exp-dense" },
        { label: "It looks about the same as the good frames", next: "scan" }
      ]
    },

    "exp-thin": {
      question: "Now look at the printing along the film's edge. Is it dark and crisp, or faint?",
      note: "Every roll gets the same factory exposure on its edge printing, so faint printing points to development, not to your camera.",
      answers: [
        { label: "Faint", next: "underdeveloped" },
        { label: "Dark and crisp", next: "exp-thin-howmany" }
      ]
    },

    "underdeveloped": {
      result: "Underdeveloped",
      kind: "maybe",
      explain: "The film didn't get enough development, so the pictures and the edge printing both came out thin.",
      spot: "Thin pictures plus faint edge printing mean development. Thin pictures with strong edge printing mean the camera or the settings.",
      candidates: [
        "Lab or home chemistry worn out",
        "Developing time too short, or the developer too cold",
        "Film shot at a higher ISO than the box says, but not pushed in developing"
      ],
      narrow: [
        "Who developed it?",
        "Did you shoot it above the box speed, and did you tell the lab?"
      ],
      fix: "If you shoot film at a higher ISO than the box says, ask the lab to push it. At home, check your developer's age, time and temperature.",
      youtube_id: ""
    },

    "exp-thin-howmany": {
      question: "Is every frame thin, or only some?",
      answers: [
        { label: "Every frame", next: "roll-under" },
        { label: "Only some frames", next: "exp-thin-which" }
      ]
    },

    "roll-under": {
      result: "The whole roll was underexposed",
      kind: "maybe",
      explain: "The camera consistently gave the film less light than it needed.",
      spot: "When a whole roll is thin but the edge printing is strong, check the camera's ISO setting and meter first.",
      candidates: [
        "The camera was set to a higher ISO than the film, or misread the canister's code",
        "The meter misread because of a weak or wrong battery",
        "A broken meter or a faulty shutter"
      ],
      narrow: [
        "What ISO was set, and what does the film box say?",
        "Does the canister have a checkered pattern (a DX code), and does your camera read it?",
        "When was the battery last changed? Does the meter react when you point it at a lamp?"
      ],
      fix: "Check the ISO every time you load a new film, and now and then compare your meter with a light meter app on your phone.",
      youtube_id: ""
    },

    "exp-thin-which": {
      question: "What were those scenes like?",
      answers: [
        { label: "Bright sky, snow, beach, or a subject with light behind them", next: "meter-bright" },
        { label: "Night shots with exposures longer than about a second", next: "reciprocity" },
        { label: "Flash shots of something far away", next: "flash-range" },
        { label: "Dim light, and I chose the settings myself", next: "settings-under" },
        { label: "Dim light, and the camera was on automatic", next: "not-enough-light" }
      ]
    },

    "meter-bright": {
      result: "The meter was fooled by a bright scene",
      kind: "cause",
      explain: "A light meter assumes every scene is middle gray. A bright background makes it think there's more light than your subject is getting, so it darkens everything and faces turn into silhouettes.",
      spot: "Look for a dark subject against a bright background: a person in front of a window, a skier on snow, someone with the sun behind them.",
      fix: "Take your meter reading up close on your subject, or give one or two stops more light than the meter says.",
      youtube_id: ""
    },

    "reciprocity": {
      result: "Long exposures needed extra time",
      kind: "cause",
      explain: "In exposures longer than about a second, film becomes less sensitive (this is called reciprocity failure), so the time your meter suggests isn't enough.",
      spot: "Thin night frames, while the daytime frames on the same roll look fine.",
      fix: "Look up your film's reciprocity chart and lengthen long exposures, often to double the time or more.",
      youtube_id: ""
    },

    "flash-range": {
      result: "The subject was beyond the flash's reach",
      kind: "cause",
      explain: "Flash light falls off quickly with distance. Things near you are lit, but the subject and background fade into darkness.",
      spot: "A bright foreground (a table, the back of someone's head) with a dark subject behind it.",
      fix: "Stay within your flash's range, which is only a few meters on a small flash, or use faster film.",
      youtube_id: ""
    },

    "settings-under": {
      result: "Your settings let in too little light",
      kind: "cause",
      explain: "Shutter speed, aperture and ISO work together, and here they added up to too little light for the scene.",
      spot: "Compare the settings you remember with what the meter suggested. Dim indoor light usually needs far more exposure than it seems to.",
      fix: "Follow the meter (or a light meter app), and learn your slowest safe handheld speed so you know when to open up the aperture instead.",
      youtube_id: ""
    },

    "not-enough-light": {
      result: "Not enough light for the film",
      kind: "cause",
      explain: "The camera ran out of aperture and shutter speed to work with. Many point-and-shoots underexpose quietly instead of warning you.",
      spot: "Dim indoor or evening scenes shot on automatic, while daylight frames on the same roll look fine.",
      fix: "Use faster film (ISO 400 to 800) indoors, or turn the flash on.",
      youtube_id: ""
    },

    "exp-dense": {
      question: "Is every frame dense, or only some?",
      note: "Color negative film handles a stop or two of extra light well, so a slightly dense negative often scans fine.",
      answers: [
        { label: "Every frame", next: "roll-over" },
        { label: "Only some frames", next: "exp-dense-which" }
      ]
    },

    "roll-over": {
      result: "The whole roll got too much light or too much development",
      kind: "maybe",
      explain: "Every frame is dense, so the cause affected the whole roll: either the camera's exposure or the developing.",
      spot: "Very dark edge printing points to development. Normal edge printing points to the camera.",
      candidates: [
        "The camera was set to a lower ISO than the film",
        "The meter misread",
        "The roll was pushed or overdeveloped (edge printing very dark, contrast harsh)"
      ],
      narrow: [
        "What ISO was set, and what does the film box say?",
        "Is the edge printing unusually dark?",
        "Did anyone ask for push processing?"
      ],
      fix: "Check the ISO when you load film, and only ask the lab to push a roll you shot above its box speed.",
      youtube_id: ""
    },

    "exp-dense-which": {
      question: "What do those frames have in common?",
      answers: [
        { label: "A dark subject or a dark background", next: "meter-dark" },
        { label: "Fast shutter speeds on an old camera", next: "sticky-shutter" },
        { label: "Small apertures (f/11, f/16) on an SLR", next: "sticky-aperture" },
        { label: "I chose the settings myself", next: "settings-over" }
      ]
    },

    "meter-dark": {
      result: "The meter was fooled by a dark scene",
      kind: "cause",
      explain: "The meter tries to make every scene middle gray, so a dark scene gets brightened and the whites and highlights blow out.",
      spot: "Washed-out frames of a black cat, a dark stage, or a subject in front of a dark background.",
      fix: "Take your reading from something mid-toned, like grass or a gray sweater, or give one stop less light than the meter says.",
      youtube_id: ""
    },

    "sticky-shutter": {
      result: "A sticky or slow shutter",
      kind: "cause",
      explain: "A sluggish shutter stays open longer than it should, so the fastest speeds overexpose the most.",
      spot: "Overexposure that gets worse the faster the shutter speed you chose.",
      fix: "Test each speed with the back open (fast speeds should look like a quick blink), then have the camera serviced.",
      youtube_id: ""
    },

    "sticky-aperture": {
      result: "Sticky aperture blades",
      kind: "cause",
      explain: "Oil on the aperture blades makes them close too slowly, so the picture is taken with the lens wider open than you set it.",
      spot: "Set f/16, look into the front of the lens and fire. The blades should snap down to a small hole and back. If they lag, that's your problem.",
      fix: "Have the lens cleaned. It's a common repair.",
      youtube_id: ""
    },

    "settings-over": {
      result: "Your settings let in too much light",
      kind: "cause",
      explain: "The shutter was too slow, the aperture too wide, or both, for how bright the scene was.",
      spot: "Compare the settings you remember with the meter's reading. Bright sun on ISO 400 film needs a fast shutter and a small aperture.",
      fix: "Follow the meter, or use the sunny 16 rule on bright days: f/16 at a shutter speed of 1 over your ISO.",
      youtube_id: ""
    },

    /* ---------- Blurry or soft ---------- */

    "blur": {
      question: "Zoom into the scan, or look at the negative with a magnifier. Is anything in the picture sharp?",
      note: "Look at the grain too: the fine speckle all over the image. If even the grain is soft, the scanner was out of focus, not your camera.",
      answers: [
        { label: "Yes, something is sharp", next: "blur-some" },
        { label: "No, nothing is sharp", next: "blur-none" },
        { label: "Even the grain is soft", next: "scan-soft" }
      ]
    },

    "blur-some": {
      question: "Which describes it best?",
      answers: [
        { label: "Still things are sharp, but moving things are smeared", next: "motion-blur" },
        { label: "Something in front of or behind my subject is sharp", next: "blur-missed" },
        { label: "My subject is only partly sharp, and the background is very soft", next: "shallow-dof" }
      ]
    },

    "motion-blur": {
      result: "Your subject moved",
      kind: "cause",
      explain: "The shutter stayed open long enough for movement to smear across the frame.",
      spot: "Buildings and trees are crisp, but people, hands or cars are streaked.",
      fix: "Use a faster shutter speed (about 1/250 second for people walking, 1/500 or faster for sport), opening up the aperture or using faster film to get there.",
      youtube_id: ""
    },

    "blur-missed": {
      question: "Does it miss the same way on most frames?",
      answers: [
        { label: "Only now and then", next: "missed-focus" },
        { label: "The same way, roll after roll", next: "rangefinder-off" }
      ]
    },

    "missed-focus": {
      result: "Focus landed on the wrong thing",
      kind: "cause",
      explain: "The camera focused, just not on your subject.",
      spot: "Find what is sharp. If it's the wall behind someone's head, or a fence in front of them, the focus missed.",
      fix: "Focus on the eyes. With autofocus, check which focus point is active; with manual focus, take a moment to check before you press.",
      youtube_id: ""
    },

    "rangefinder-off": {
      result: "The focusing system is out of adjustment",
      kind: "cause",
      explain: "The camera tells you it's in focus when the lens isn't actually there, so every shot misses the same way.",
      spot: "Focus on something far away. In a rangefinder, the two images in the focus patch should line up exactly at infinity. If they don't, or close subjects are always soft in the same way, the camera needs adjusting.",
      fix: "Have the rangefinder or focusing screen adjusted at a repair shop.",
      youtube_id: ""
    },

    "shallow-dof": {
      result: "Too little depth of field",
      kind: "cause",
      explain: "Focus and exposure were right, but the aperture was so wide that only a thin slice of the scene could be sharp.",
      spot: "Eyes sharp but ears soft, or one person in a group sharp and the others not, usually at f/1.4 to f/2.8.",
      fix: "Stop down (f/8 is a good start for groups), and use the depth-of-field scale on the lens if it has one.",
      youtube_id: ""
    },

    "blur-none": {
      question: "Are edges doubled or streaked in one direction, even on things that weren't moving?",
      note: "Small lights give it away: they turn into short lines or squiggles.",
      answers: [
        { label: "Yes", next: "shake" },
        { label: "No, everything is evenly soft", next: "blur-hazy" }
      ]
    },

    "shake": {
      result: "The camera moved",
      kind: "cause",
      explain: "The camera moved during the exposure, so everything smeared in the same direction.",
      spot: "Every edge is doubled the same way, and points of light turn into little lines or squiggles.",
      fix: "Keep the shutter speed at least 1 over the lens's focal length (1/60 second for a 50mm lens). Brace your elbows, breathe out and squeeze the button gently, or use a tripod.",
      youtube_id: ""
    },

    "blur-hazy": {
      question: "Is the whole picture also hazy, with glowing highlights and low contrast?",
      answers: [
        { label: "Yes", next: "dirty-lens" },
        { label: "No", next: "blur-close" }
      ]
    },

    "dirty-lens": {
      result: "A dirty, hazy or fungused lens",
      kind: "cause",
      explain: "Smudges on the glass, or haze or fungus inside the lens, scatter light across the picture.",
      spot: "Take the lens off (or open the empty camera with the shutter on B), and shine a flashlight through it. Smudges, a milky haze or web-like threads show up clearly.",
      fix: "Clean the front glass with a lens cloth. Haze or fungus inside the lens needs a repair shop.",
      youtube_id: ""
    },

    "blur-close": {
      question: "How close were you to your subject?",
      answers: [
        { label: "Very close", next: "too-close" },
        { label: "A normal distance", next: "overall-soft" }
      ]
    },

    "too-close": {
      result: "Too close to focus",
      kind: "cause",
      explain: "Every lens has a minimum focusing distance. Closer than that, it can't focus at all.",
      spot: "Close-ups of flowers, food or faces that are soft all over. The minimum distance is printed on the focus ring.",
      fix: "Step back to the minimum distance and crop later, or use a close-up filter.",
      youtube_id: ""
    },

    "overall-soft": {
      result: "Everything is a little soft",
      kind: "maybe",
      explain: "Nothing is crisp, but nothing is smeared either, so something stopped the whole picture from coming into focus.",
      spot: "Check the grain first. Soft grain means the scan was out of focus; sharp grain on a soft picture means the photo itself.",
      candidates: [
        "The lens was left at the wrong distance (manual focus)",
        "The distance was guessed wrong on a zone-focus camera",
        "The scanner was out of focus",
        "The film wasn't lying flat in the camera",
        "A simple plastic lens"
      ],
      narrow: [
        "Is the grain sharp in the scan?",
        "Did you focus, or is the camera fixed-focus?",
        "Are other rolls from this camera sharp?"
      ],
      fix: "Check the focus before each shot. On a zone-focus camera, set the distance to match how far away your subject is.",
      youtube_id: ""
    },

    /* ---------- Fog, streaks or flare ---------- */

    "fog": {
      question: "Does the glow or streak spread into the film's edges, where the sprocket holes and printing are?",
      note: "The lens can only light the picture area. Anything in the edges got onto the film some other way.",
      tip: "Stray light darkens the negative, so on the scan it shows up bright: red, orange or white on color film, white on black-and-white film.",
      answers: [
        { label: "Yes, it reaches the edges", next: "fog-edges" },
        { label: "No, it stays inside the picture", next: "fog-inside" }
      ]
    },

    "fog-edges": {
      question: "What shape is it, and where?",
      answers: [
        { label: "An even gray veil over everything", next: "fog-roll" },
        { label: "A run of frames ruined, worst at one end", next: "back-opened" },
        { label: "Only the first one or two frames", next: "loading-fog" },
        { label: "The last frames, with a straight edge", next: "not-rewound" },
        { label: "The same streak in the same place on many frames", next: "fog-leak-where" },
        { label: "Streaks running along the length of the film, across the gaps between frames", next: "felt-lips" },
        { label: "Wavy bands that repeat along the roll", next: "xray" }
      ]
    },

    "fog-roll": {
      result: "Fog over the whole roll",
      kind: "maybe",
      explain: "Something gave the whole roll a little unwanted exposure before it was developed, so everything looks veiled and flat.",
      spot: "Look at the film past the last frame. It should be clear on black-and-white film, or an even orange on color. A gray veil there means the whole roll is fogged.",
      candidates: [
        "Expired film",
        "Heat (film left in a car or in the sun)",
        "Light at the lab or in the darkroom",
        "Airport X-ray, on fast film"
      ],
      narrow: [
        "What's the expiration date on the box?",
        "Where was the film kept before and after shooting?",
        "Did it go through airport security in your carry-on?",
        "Who developed it?"
      ],
      fix: "Keep film somewhere cool, and give expired film about one extra stop of light for every decade past its date.",
      youtube_id: ""
    },

    "loading-fog": {
      result: "Loading fog (this is normal)",
      kind: "info",
      explain: "The start of every roll catches a little light while you load it. Nothing is wrong with your camera.",
      spot: "Only the first frame or two are affected, and the fog fades quickly along the roll.",
      fix: "Load in the shade, and fire two blank frames after closing the back.",
      youtube_id: ""
    },

    "not-rewound": {
      result: "The film wasn't fully rewound",
      kind: "cause",
      explain: "The back was opened while some film was still outside the canister.",
      spot: "The last frames are fogged, with a fairly straight edge where the canister protected the rest.",
      fix: "Keep rewinding until you feel the film let go of the spool, then give it a couple more turns.",
      youtube_id: ""
    },

    "fog-leak-where": {
      question: "Hold the strip with the picture upright, sprocket holes along the top and bottom. Where does the streak come in?",
      note: "This tells you which part of the camera is leaking.",
      answers: [
        { label: "From one short end, the same end each time", next: "leak-hinge" },
        { label: "From the top or bottom edge, through the sprocket holes", next: "leak-channel" },
        { label: "A small spot or glow, always in the same place", next: "leak-window" }
      ]
    },

    "leak-hinge": {
      result: "A light leak at the door's hinge or latch",
      kind: "cause",
      explain: "The foam strips along the hinge or latch side of the camera back have crumbled, letting light sneak in.",
      spot: "Open the back and touch the foam in the grooves. Sticky, crumbly or missing foam is the culprit. Leaks are worse on frames that sat in the camera in sunlight.",
      fix: "Replace the light seals. Inexpensive kits exist, and it's a good first repair to learn.",
      youtube_id: ""
    },

    "leak-channel": {
      result: "A light leak along the door's top or bottom",
      kind: "cause",
      explain: "The seals in the long grooves along the top and bottom of the camera back have worn out.",
      spot: "Streaks that come in through the sprocket holes, along the long side of the frame.",
      fix: "Replace the seals in those grooves.",
      youtube_id: ""
    },

    "leak-window": {
      result: "A light leak through a small window",
      kind: "cause",
      explain: "The little window that shows the film canister, or the frame counter window, is letting light through.",
      spot: "A small glow in exactly the same place on every frame, lined up with a window on the camera back.",
      fix: "Cover the window with black tape.",
      youtube_id: ""
    },

    "felt-lips": {
      result: "Light got in through the canister",
      kind: "cause",
      explain: "Light leaked past the felt slot the film comes out of, often with a reused or bulk-loaded canister, or one left in bright sun before loading.",
      spot: "Streaks that run along the whole strip, crossing the gaps between frames, instead of sitting inside each frame.",
      fix: "Use fresh canisters, and keep film in its tub or box until you load it.",
      youtube_id: ""
    },

    "xray": {
      result: "Possible X-ray damage",
      kind: "maybe",
      explain: "Some airport scanners are strong enough to fog film, especially fast film, and they leave a telltale pattern.",
      spot: "Wavy, repeating bands of fog on film that went through airport security.",
      candidates: [
        "An airport carry-on scanner (newer CT scanners especially), worst on ISO 800 and up",
        "Heat damage"
      ],
      narrow: [
        "Did the film fly? In your carry-on or in checked bags?",
        "What ISO was it?"
      ],
      fix: "Carry film in your hand luggage, in a clear bag, and ask security to inspect it by hand.",
      youtube_id: ""
    },

    "fog-inside": {
      question: "Was the sun or a bright light in the frame, or just outside it?",
      answers: [
        { label: "Yes", next: "flare" },
        { label: "No, and it shows up on most frames", next: "body-leak" }
      ]
    },

    "flare": {
      result: "Lens flare",
      kind: "cause",
      explain: "Bright light bouncing around inside the lens makes glowing blobs, rings or a washed-out veil.",
      spot: "The glow lines up with the light source, and often comes with a row of rings or polygons across the frame.",
      fix: "Use a lens hood, shade the lens with your hand, or move so the light is out of the frame.",
      youtube_id: ""
    },

    "body-leak": {
      result: "A leak inside the camera body",
      kind: "maybe",
      explain: "Light is reaching the film from somewhere inside the camera, but not past the door seals.",
      spot: "A sharp dot or line in the same place on many frames that doesn't reach the film's edges.",
      candidates: [
        "A pinhole in a cloth shutter curtain, burned by the sun through the lens (rangefinders)",
        "A loose lens mount or a cracked body",
        "A hazy lens"
      ],
      narrow: [
        "Is it a sharp dot or line in the same place each time?",
        "Does the lens wobble on the camera?",
        "Was the camera ever left pointing at the sun without a lens cap?"
      ],
      fix: "Keep the cap on a rangefinder when you aren't shooting, and have a holed curtain patched.",
      youtube_id: ""
    },

    /* ---------- Marks and scratches ---------- */

    "marks": {
      question: "Tilt the negative under a lamp. Is the mark on the negative itself?",
      note: "Scratches catch the light as you tilt. Dust sits on top and blows off.",
      tip: "Dust and most scratches block light, so they scan as white. A deep scratch through the image layer can scan as a dark or colored line.",
      answers: [
        { label: "No, it's only in the scan", next: "scan-dust" },
        { label: "Yes, it's on the negative", next: "marks-what" }
      ]
    },

    "marks-what": {
      question: "What does it look like?",
      answers: [
        { label: "A straight line along the film, crossing the gaps between frames", next: "marks-line" },
        { label: "Short random scratches, fingerprints or scuffs", next: "handling" },
        { label: "Small crescent-shaped marks", next: "kinks" },
        { label: "White specks, hairs or fibers", next: "neg-dust" },
        { label: "Branching marks, like a tree or lightning", next: "static" },
        { label: "Spots, drips or uneven streaks", next: "home-dev-marks" }
      ]
    },

    "marks-line": {
      question: "Is the line in the same position all along the roll?",
      answers: [
        { label: "Yes", next: "long-scratch" },
        { label: "No, it wanders", next: "handling" }
      ]
    },

    "long-scratch": {
      result: "A scratch along the whole roll",
      kind: "maybe",
      explain: "Something rubbed the film the whole way along as it moved, in the camera, the canister or the lab's machine.",
      spot: "A straight line in the same position on every frame, crossing the gaps between them. Check your other rolls: if it follows the camera, look at the camera; if it follows the lab, it's theirs.",
      candidates: [
        "Grit in the canister's felt slot, scratching on every wind and rewind",
        "A burr or grit on the camera's pressure plate or film rails",
        "A roller in the lab's processing machine"
      ],
      narrow: [
        "Is it on other rolls from the same camera?",
        "On other rolls from the same lab?",
        "Was it a reused or bulk-loaded canister?",
        "Is it on the shiny side of the film or the dull side?"
      ],
      fix: "Wipe the pressure plate and film rails with a soft cloth, and use fresh canisters.",
      youtube_id: ""
    },

    "handling": {
      result: "Handling damage",
      kind: "cause",
      explain: "Scratches, scuffs and fingerprints from touching the film, dirty sleeves or rough cleaning, during developing, drying or sleeving.",
      spot: "Marks at random angles and places, often near the edges where the film gets held.",
      fix: "Hold film by its edges, keep it in sleeves, and blow dust off instead of wiping it.",
      youtube_id: ""
    },

    "kinks": {
      result: "Kink marks",
      kind: "cause",
      explain: "The film was bent sharply, usually while it was being loaded onto a developing reel, and the bend left a mark.",
      spot: "Small dark or light half-moon shapes, about the size of a fingernail.",
      fix: "Practice loading developing reels with a spare roll in daylight until it feels smooth.",
      youtube_id: ""
    },

    "neg-dust": {
      result: "Dust on the negative",
      kind: "cause",
      explain: "Dust and fibers settle on film as it dries or sits in storage, and they block light in the scan.",
      spot: "Look at the negative at an angle under a lamp. Dust sits on the surface and moves when you blow on it.",
      fix: "Blow dust off with a hand blower before scanning, and dry film somewhere dust-free.",
      youtube_id: ""
    },

    "static": {
      result: "Static marks",
      kind: "cause",
      explain: "Rewinding film quickly in cold, dry air can make tiny sparks, and the sparks expose the film.",
      spot: "Branching or dotted marks like tiny lightning, more common in winter.",
      fix: "Rewind slowly and steadily, especially in cold, dry weather.",
      youtube_id: ""
    },

    "home-dev-marks": {
      result: "Marks from home developing",
      kind: "maybe",
      explain: "Something in the developing or drying left marks on the film.",
      spot: "Marks that look like dried drips, round dots, or streaks lined up with the sprocket holes.",
      candidates: [
        "Water spots from drying",
        "Air bubbles stuck to the film during developing (small clear dots that scan black)",
        "Uneven streaks from agitation, spreading out from the sprocket holes"
      ],
      narrow: [
        "Was it developed at a lab or at home?",
        "Did you use a wetting agent in the final rinse?",
        "Did you tap the tank after pouring in the developer?"
      ],
      fix: "Tap the tank after pouring, agitate in a steady rhythm, and finish with a wetting agent such as Photo-Flo.",
      youtube_id: ""
    },

    /* ---------- Color and contrast ---------- */

    "color": {
      question: "Is it black-and-white film or color film?",
      note: "The film's name is printed along its edge. Black-and-white negatives look gray and silvery; color negatives have an orange base.",
      answers: [
        { label: "Color", next: "color-neg" },
        { label: "Black-and-white", next: "bw-what" }
      ]
    },

    "color-neg": {
      question: "Does the problem show on the negative, or does the negative look like the others on the roll?",
      note: "Color negatives always look orange, and that's normal. Compare with the other frames rather than judging the color.",
      tip: "Color negatives reverse the colors as well as the tones, so you can't judge color from the negative. Here the scan does most of the work.",
      answers: [
        { label: "The negative looks like the others", next: "scan-color" },
        { label: "It's on the negative too, or I can't tell", next: "color-what" }
      ]
    },

    "color-what": {
      question: "What kind of color problem is it?",
      answers: [
        { label: "Everything orange or yellow, shot indoors", next: "tungsten" },
        { label: "A green tint under office or shop lights", next: "green-cast" },
        { label: "A blue tint in shade, in snow or on a cloudy day", next: "blue-cast" },
        { label: "Muddy and grainy, with green or purple shadows", next: "color-under" },
        { label: "Faded, flat and off-color on every frame", next: "expired" },
        { label: "Wild colors and very high contrast on every frame", next: "wrong-process" },
        { label: "Flat and washed out only where the sun was near", next: "flare" }
      ]
    },

    "tungsten": {
      result: "Household bulbs on daylight film",
      kind: "cause",
      explain: "Most color film is balanced for daylight. Ordinary indoor bulbs are much warmer, so everything turns orange.",
      spot: "Indoor frames are orange, while outdoor frames on the same roll look normal.",
      fix: "Use flash indoors, a blue 80A filter, or film made for tungsten light. You can also correct a lot of it in the scan.",
      youtube_id: ""
    },

    "green-cast": {
      result: "Fluorescent or LED light",
      kind: "cause",
      explain: "Many fluorescent tubes and cheaper LEDs give off light with a green tinge that film records faithfully.",
      spot: "A green tint on frames taken under office, shop or kitchen lights.",
      fix: "Use flash, or correct the tint in the scan.",
      youtube_id: ""
    },

    "blue-cast": {
      result: "Blue light in the shade",
      kind: "cause",
      explain: "Open shade, snow and overcast days are lit by the blue sky rather than the sun, so color film records them cool.",
      spot: "Blue-looking faces in the shade, while sunny frames on the same roll look normal.",
      fix: "Use a warming 81A filter, or warm the colors up in the scan.",
      youtube_id: ""
    },

    "color-under": {
      result: "Underexposed color film",
      kind: "cause",
      explain: "A thin negative forces the scanner to stretch what little information there is, so the shadows turn muddy and take on odd colors.",
      spot: "Look at the negative: thin and pale, with little detail in the shadows.",
      fix: "Give color negative film plenty of light. It handles a stop of overexposure far better than underexposure.",
      related: [{ label: "More on photos that came out too dark", next: "exposure" }],
      youtube_id: ""
    },

    "expired": {
      result: "Expired or heat-damaged film",
      kind: "cause",
      explain: "Film loses sensitivity and its colors drift as it ages, and faster still if it's kept warm.",
      spot: "Every frame on the roll looks faded and off-color, and the film past the last frame looks foggy instead of a clean orange. Check the date on the box.",
      fix: "Store film somewhere cool, and give expired film an extra stop of light for every decade past its date.",
      youtube_id: ""
    },

    "wrong-process": {
      result: "The wrong developing process",
      kind: "maybe",
      explain: "Each kind of film needs its own chemistry. Developed in the wrong one, the colors and contrast go wild.",
      spot: "Read the film's name off its edge printing and look it up. Slide film is developed in E-6 chemistry; color negative film in C-41.",
      candidates: [
        "Slide film developed as color negative film (C-41), or the reverse. This is called cross-processing.",
        "Color film developed in black-and-white chemistry"
      ],
      narrow: [
        "What does the printing on the film's edge say it is?",
        "What process did you ask the lab for?"
      ],
      fix: "Tell the lab exactly which film it is, or let them read the canister.",
      youtube_id: ""
    },

    "bw-what": {
      question: "What's wrong with it?",
      answers: [
        { label: "Harsh contrast and blown-out highlights", next: "bw-overdev" },
        { label: "Flat, gray and muddy", next: "bw-flat" },
        { label: "Washed out only where the sun was near", next: "flare" },
        { label: "A color tint on a black-and-white scan", next: "bw-tint" }
      ]
    },

    "bw-overdev": {
      result: "Overdeveloped",
      kind: "cause",
      explain: "The film was developed too long or too warm, or pushed by mistake, so the bright parts of the scene built up too much density.",
      spot: "A dense negative with very dark edge printing.",
      fix: "At home, check the developing time for your film and developer, and keep the developer at the right temperature (usually 20°C / 68°F). With a lab, ask whether it was pushed.",
      related: [{ label: "More on photos that came out too light", next: "exposure" }],
      youtube_id: ""
    },

    "bw-flat": {
      result: "A flat black-and-white negative",
      kind: "maybe",
      explain: "There's too little difference between the darks and lights on the negative, so the print or scan looks gray all over.",
      spot: "Check the edge printing and the film past the last frame. Faint printing means development; a grayish base means fog; normal printing on a thin frame means exposure.",
      candidates: [
        "Underexposure",
        "Underdevelopment",
        "Fog from expired or heat-damaged film"
      ],
      narrow: [
        "Is the edge printing faint?",
        "Is the film past the last frame clear, or grayish?"
      ],
      fix: "Give black-and-white film enough light, and check your developing time and temperature.",
      related: [{ label: "More on photos that came out too dark or light", next: "exposure" }],
      youtube_id: ""
    },

    "bw-tint": {
      result: "Scanned in color",
      kind: "cause",
      explain: "The scan was saved as a color file and picked up the slight tint of the film base.",
      spot: "Black-and-white pictures with a faint blue, purple or brown tint, all the same.",
      fix: "Ask the lab for grayscale scans, or remove the color from the files.",
      youtube_id: ""
    },

    /* ---------- Framing and spacing ---------- */

    "framing": {
      question: "What's wrong with the framing?",
      answers: [
        { label: "Two pictures on top of each other", next: "frame-double" },
        { label: "Frames overlap, or the gaps between them vary", next: "advance-fault" },
        { label: "Part of my subject is cut off compared with what I saw", next: "frame-cut" },
        { label: "A tilted horizon, or the composition just feels off", next: "out-of-scope" }
      ]
    },

    "frame-double": {
      question: "Is it every frame, with the two layers lined up?",
      answers: [
        { label: "Yes, the whole roll", next: "shot-twice" },
        { label: "Only some frames", next: "no-advance" }
      ]
    },

    "shot-twice": {
      result: "The roll was shot twice",
      kind: "cause",
      explain: "An already-used roll went back into the camera.",
      spot: "Every frame is a double exposure, with the two layers lined up neatly.",
      fix: "Rewind until the leader disappears into the canister, or fold the leader over on finished rolls so you can tell them apart.",
      youtube_id: ""
    },

    "no-advance": {
      result: "The film didn't move on",
      kind: "maybe",
      explain: "The camera took two pictures on the same piece of film because the film didn't advance in between.",
      spot: "Look at the sprocket holes around the doubled frames. Torn holes mean the camera couldn't grip the film.",
      candidates: [
        "The advance lever slipped or wasn't wound all the way",
        "The multiple-exposure button was pressed",
        "Torn sprocket holes, so the film stopped moving"
      ],
      narrow: [
        "Did the frame counter move?",
        "Are any sprocket holes torn?"
      ],
      fix: "Wind the lever all the way each time, and stop if winding suddenly feels too easy or too stiff.",
      youtube_id: ""
    },

    "advance-fault": {
      result: "A film advance fault",
      kind: "cause",
      explain: "The winding mechanism is spacing the frames unevenly.",
      spot: "Gaps between frames that change width, or frames that overlap.",
      fix: "This one needs a repair shop.",
      youtube_id: ""
    },

    "frame-cut": {
      question: "What kind of camera was it?",
      answers: [
        { label: "Rangefinder or point-and-shoot, and my subject was close", next: "parallax" },
        { label: "An SLR, and there's a bit more in the picture than I saw", next: "coverage" },
        { label: "The scan cut off part that I can see on the negative", next: "scan-crop" }
      ]
    },

    "parallax": {
      result: "Parallax",
      kind: "cause",
      explain: "On these cameras the viewfinder sits above and to one side of the lens. Up close, the lens sees a slightly shifted view.",
      spot: "Close-up subjects cut off at the top or side, while distant shots are framed fine.",
      fix: "Use the close-range frame lines in the viewfinder if it has them, and leave extra room at the top and side.",
      youtube_id: ""
    },

    "coverage": {
      result: "Viewfinder coverage (this is normal)",
      kind: "info",
      explain: "Many SLRs show only about 90 to 95 percent of what ends up on the film.",
      spot: "A little extra around every edge, the same on every frame.",
      fix: "Nothing to fix. Frame a touch tighter if it bothers you.",
      youtube_id: ""
    },

    "out-of-scope": {
      result: "That's an artistic choice",
      kind: "info",
      explain: "This guide covers technical problems. Tilted horizons and composition are about seeing, and they're well worth learning too.",
      spot: "If the picture is sharp, well exposed and clean, the camera did its job.",
      fix: "Many cameras take a grid focusing screen, and straightening a horizon in the scan is easy.",
      youtube_id: ""
    },

    /* ---------- Part of the frame is dark ---------- */

    "partial": {
      question: "What shape is the dark area?",
      tip: "An area that got no light is clear on the negative, so it scans black.",
      answers: [
        { label: "A straight band down one side", next: "part-band" },
        { label: "A soft, blurry dark blob at an edge or corner", next: "finger" },
        { label: "Dark rounded corners all around", next: "vignetting" },
        { label: "A hard dark edge along one side of every frame", next: "blocked" }
      ]
    },

    "part-band": {
      question: "Did you use flash?",
      answers: [
        { label: "Yes", next: "sync" },
        { label: "No", next: "capping" }
      ]
    },

    "sync": {
      result: "Faster than the flash sync speed",
      kind: "cause",
      explain: "At fast shutter speeds, the shutter's two curtains travel as a narrow slit. When the flash fires, part of the frame is still covered.",
      spot: "A straight dark band on flash shots only, usually at speeds faster than 1/60 or 1/125 second.",
      fix: "Set the shutter to the sync speed or slower. It's often marked on the dial in a different color or with a lightning bolt.",
      youtube_id: ""
    },

    "capping": {
      result: "An uneven shutter",
      kind: "cause",
      explain: "One shutter curtain lags at fast speeds, so one side of the frame gets less light or none.",
      spot: "A dark band that's worse at the fastest speeds and gone at slow ones.",
      fix: "Avoid the fastest speeds, and have the shutter serviced.",
      youtube_id: ""
    },

    "finger": {
      result: "Something in front of the lens",
      kind: "cause",
      explain: "A finger or the camera strap crept in front of the lens. It's so close to the lens that it shows up as a soft blur.",
      spot: "A soft, out-of-focus dark or reddish blob at an edge or corner, on a camera where you don't look through the lens.",
      fix: "Hold the camera with your fingers well behind the lens, and tuck the strap away.",
      youtube_id: ""
    },

    "vignetting": {
      result: "Dark corners",
      kind: "maybe",
      explain: "Something is cutting off light at the corners of the frame.",
      spot: "All four corners darken evenly. If it fades when you stop down to f/8, it's the lens itself.",
      candidates: [
        "A lens hood that's wrong for the lens, or too long",
        "Several filters stacked on a wide lens",
        "The lens's own natural falloff, wide open"
      ],
      narrow: [
        "Are you using a hood or filters?",
        "Does it go away at f/8?"
      ],
      fix: "Use the hood made for your lens, and one filter at a time.",
      youtube_id: ""
    },

    "blocked": {
      result: "Something blocking the light",
      kind: "maybe",
      explain: "Something inside or in front of the camera is shading the same part of every frame.",
      spot: "A hard-edged dark area in the same place on every frame.",
      candidates: [
        "The lens cap partly on",
        "The SLR's mirror not lifting all the way"
      ],
      narrow: [
        "Does it happen on every frame?",
        "Does the viewfinder black out completely when you fire?"
      ],
      fix: "Check the cap, and have the mirror looked at if the viewfinder doesn't black out fully when you fire.",
      youtube_id: ""
    },

    /* ---------- Scan problems ---------- */

    "scan": {
      question: "The negative looks fine, but the scan doesn't. What's wrong with the scan?",
      note: "Labs scan with automatic settings, and those make mistakes. All of these can be fixed with a new scan.",
      answers: [
        { label: "Too dark or too light", next: "scan-auto" },
        { label: "Wrong colors", next: "scan-color" },
        { label: "White specks or hairs that aren't on the negative", next: "scan-dust" },
        { label: "Rainbow rings or ripples", next: "newton" },
        { label: "Soft everywhere, even the grain", next: "scan-soft" },
        { label: "Edges cut off, or a frame split across two images", next: "scan-crop" },
        { label: "Blocky skies or bands of color", next: "scan-lowres" },
        { label: "Uneven brightness or tint (I scanned it with a camera)", next: "backlight" }
      ]
    },

    "scan-auto": {
      result: "The scanner changed the brightness",
      kind: "cause",
      explain: "Scanners brighten dark scenes and darken bright ones on their own. A night scene turned gray and grainy is typical.",
      spot: "The negative looks like its neighbors, but the scan is much brighter or darker than you remember the scene.",
      fix: "Ask the lab for a rescan, or scan with automatic exposure turned off.",
      youtube_id: ""
    },

    "scan-color": {
      result: "The scanner got the colors wrong",
      kind: "cause",
      explain: "Turning an orange color negative into a positive takes a guess at the film type and the light. When the scanner guesses wrong, the colors shift.",
      spot: "The negative looks like the others on the roll, but this scan's colors are off.",
      fix: "Ask for a rescan, or choose the right film profile in your scanning software.",
      youtube_id: ""
    },

    "scan-dust": {
      result: "Dust on the scanner",
      kind: "cause",
      explain: "Dust or hairs on the scanner's glass or film holder show up on the scan but not on your negative.",
      spot: "The same speck in the same place on several frames, while the negatives themselves are clean.",
      fix: "Clean the scanner glass and film holder, or ask the lab for a rescan.",
      youtube_id: ""
    },

    "newton": {
      result: "Newton rings",
      kind: "cause",
      explain: "Where the film touches the glass of the scanner's holder, light makes rainbow-colored rings.",
      spot: "Rainbow rings or ripples, usually in smooth areas like sky.",
      fix: "Use anti-Newton glass or a glassless film holder.",
      youtube_id: ""
    },

    "scan-soft": {
      result: "The scanner was out of focus",
      kind: "cause",
      explain: "If even the grain is soft, the scanner didn't focus on the film. Your camera may have been fine.",
      spot: "Zoom in on the scan. Grain should look crisp and speckled; mushy grain means the scan is soft.",
      fix: "Ask for a rescan, or check the height setting on your scanner's film holder.",
      youtube_id: ""
    },

    "scan-crop": {
      result: "The scanner cropped the frame wrong",
      kind: "cause",
      explain: "The scanner guessed where the frames start and end and got it wrong, often next to a blank frame. Labs may also skip frames they think are empty.",
      spot: "Part of the picture you can see on the negative is missing from the scan, or one scan shows the end of one frame and the start of the next.",
      fix: "Ask for a rescan, or scan the whole strip at once.",
      youtube_id: ""
    },

    "scan-lowres": {
      result: "The scan is too small or too compressed",
      kind: "cause",
      explain: "Small, heavily compressed files break smooth areas into blocks and steps.",
      spot: "Blocky skies or bands of color when you zoom in, while the negative looks smooth.",
      fix: "Ask the lab for larger files, or for TIFF files instead of JPEGs.",
      youtube_id: ""
    },

    "backlight": {
      result: "Uneven light behind the negative",
      kind: "cause",
      explain: "When you scan with a camera, the light panel behind the negative has to be even and neutral, or the scan picks up its patches and tint.",
      spot: "One side of the scan brighter than the other, or a color tint that changes across the frame.",
      fix: "Use a proper light panel and a film holder that keeps the film flat.",
      youtube_id: ""
    }
  }
};
