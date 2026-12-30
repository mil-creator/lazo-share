// Landing page: the weekly note and the app waitlist form.
(function () {
  'use strict';

  // ---- Weekly note -------------------------------------------------------
  // Only the first three slides are shown; the rest is on Instagram, on purpose.
  // If a note's slides change, replace its files in /assets/notes too.
  var NOTES = [
  {
    "topic": "Start with dinner.",
    "slides": [
      {
        "src": "/assets/notes/with-beef-1.webp",
        "alt": "The can says beef. It might be 3%. One little word gives it away."
      },
      {
        "src": "/assets/notes/with-beef-2.webp",
        "alt": "The clue is the word next to “beef.”"
      },
      {
        "src": "/assets/notes/with-beef-3.webp",
        "alt": "If it says “Beef for Dogs” 95% beef or more, not counting water."
      }
    ],
    "sources": [
      {
        "name": "AAFCO Model Pet Food Regulations, PF3",
        "url": "https://www.aafco.org/wp-content/uploads/2023/04/9._FINAL_PFC_MBRC_for_Pet_Food_and_Specialty_Pet_Food.pdf"
      },
      {
        "name": "Virginia Tech Extension, FST-434",
        "url": "https://pubs.ext.vt.edu/FST/fst-434/fst-434.html"
      }
    ]
  },
  {
    "topic": "Start with the guilty look.",
    "slides": [
      {
        "src": "/assets/notes/guilty-look-1.webp",
        "alt": "Your dog isn’t confessing. That guilty face? It’s probably about you."
      },
      {
        "src": "/assets/notes/guilty-look-2.webp",
        "alt": "You come home. The trash is everywhere."
      },
      {
        "src": "/assets/notes/guilty-look-3.webp",
        "alt": "Ears back. Eyes down. “He knows.”"
      }
    ],
    "sources": [
      {
        "name": "Horowitz, Behavioural Processes, 2009",
        "url": "https://pubmed.ncbi.nlm.nih.gov/19520245/"
      },
      {
        "name": "Ostojić et al., Behavioural Processes, 2015",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4310318"
      }
    ]
  },
  {
    "topic": "Start with the emergency card.",
    "slides": [
      {
        "src": "/assets/notes/emergency-card-1.webp",
        "alt": "What prepared pet parents hand the emergency vet."
      },
      {
        "src": "/assets/notes/emergency-card-2.webp",
        "alt": "It is 2 a.m. They ask what medication your pet takes. Can you answer?"
      },
      {
        "src": "/assets/notes/emergency-card-3.webp",
        "alt": "Now picture your sitter trying to answer for you."
      }
    ],
    "sources": [
      {
        "name": "AVMA, Pet First Aid, 2025",
        "url": "https://ebusiness.avma.org/files/ProductDownloads/mcm-client-brochures-pet-first-aid-2025.pdf"
      },
      {
        "name": "ASPCA, Pet Sitter Safety, 2017",
        "url": "https://www.aspca.org/news/pet-sitter-safety-what-know-you-go"
      }
    ]
  },
  {
    "topic": "Start with the microchip.",
    "slides": [
      {
        "src": "/assets/notes/microchip-1.webp",
        "alt": "Your pet’s microchip can’t find your pet. It isn’t a tracker. It’s closer to a name tag."
      },
      {
        "src": "/assets/notes/microchip-2.webp",
        "alt": "The gate is open. Your dog is gone."
      },
      {
        "src": "/assets/notes/microchip-3.webp",
        "alt": "You think: “It’s okay, he’s chipped.”"
      }
    ],
    "sources": [
      {
        "name": "Lord et al., JAVMA, 2009",
        "url": "https://pubmed.ncbi.nlm.nih.gov/19601734/"
      },
      {
        "name": "Ohio State University, 2009",
        "url": "https://news.osu.edu/microchips-result-in-higher-rate-of-return-of-shelter-animals-to-owners/"
      },
      {
        "name": "AAHA, Pet Microchipping FAQs",
        "url": "https://www.aaha.org/resources/pet-microchipping-faqs/"
      }
    ]
  },
  {
    "topic": "Start with a slow blink.",
    "slides": [
      {
        "src": "/assets/notes/slow-blink-1.webp",
        "alt": "Blink at your cat. Slowly. Your cat might do it back."
      },
      {
        "src": "/assets/notes/slow-blink-2.webp",
        "alt": "Your cat is staring at you from across the room."
      },
      {
        "src": "/assets/notes/slow-blink-3.webp",
        "alt": "So you stare back. Bad idea. To a cat, a long stare can feel like a threat."
      }
    ],
    "sources": [
      {
        "name": "Humphrey et al., Scientific Reports, 2020",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7536207/"
      },
      {
        "name": "University of Sussex, 2020",
        "url": "https://www.sussex.ac.uk/research/full-news-list/?id=53423"
      }
    ]
  },
  {
    "topic": "Start with the fine print.",
    "slides": [
      {
        "src": "/assets/notes/insurance-pays-you-1.webp",
        "alt": "Pet insurance may not pay your vet. Often, you pay first. Then it pays you back."
      },
      {
        "src": "/assets/notes/insurance-pays-you-2.webp",
        "alt": "It’s midnight. Your dog needs the ER."
      },
      {
        "src": "/assets/notes/insurance-pays-you-3.webp",
        "alt": "You’re worried. But hey, you’re insured."
      }
    ],
    "sources": [
      {
        "name": "NAIC, Pet Insurance",
        "url": "https://content.naic.org/article/consumer-insight-pet-insurance-it-could-save-your-pets-life-could-save-you-money"
      },
      {
        "name": "Pennsylvania Insurance Department",
        "url": "https://www.pa.gov/en/agencies/insurance/consumer-help-center/learn-about-insurance/pet-insurance.html"
      }
    ]
  },
  {
    "topic": "Start with the car ride.",
    "slides": [
      {
        "src": "/assets/notes/lap-car-seat-1.webp",
        "alt": "Your lap is not a car seat. Not for a tiny dog. Not for a short drive."
      },
      {
        "src": "/assets/notes/lap-car-seat-2.webp",
        "alt": "He loves it up there. So do you."
      },
      {
        "src": "/assets/notes/lap-car-seat-3.webp",
        "alt": "Then the car ahead stops short."
      }
    ],
    "sources": [
      {
        "name": "AVMA, Safe Transport of Pets",
        "url": "https://www.avma.org/policies/safe-transport-pets-motor-vehicles"
      },
      {
        "name": "Oklahoma State University, 2018",
        "url": "https://news.okstate.edu/articles/veterinary-medicine/2018/vehicles-and-pets-what-you-need-to-know"
      },
      {
        "name": "Center for Pet Safety",
        "url": "https://www.centerforpetsafety.org/?p=807"
      }
    ]
  },
  {
    "topic": "Start with the litter box.",
    "slides": [
      {
        "src": "/assets/notes/litter-box-math-1.webp",
        "alt": "One cat needs two litter boxes. Yes, really. Here’s the math."
      },
      {
        "src": "/assets/notes/litter-box-math-2.webp",
        "alt": "One cat. One box. Sounds fair."
      },
      {
        "src": "/assets/notes/litter-box-math-3.webp",
        "alt": "The rule is one per cat, plus one. It comes from cat experts at vet schools."
      }
    ],
    "sources": [
      {
        "name": "Cornell Feline Health Center",
        "url": "https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-behavior-problems-house-soiling"
      },
      {
        "name": "Ohio State Indoor Pet Initiative",
        "url": "https://indoorpet.osu.edu/cats/basic-indoor-cat-needs/litter-boxes"
      }
    ]
  },
  {
    "topic": "Start with the tail.",
    "slides": [
      {
        "src": "/assets/notes/tail-wag-1.webp",
        "alt": "A wagging tail doesn’t mean “pet me.” Look at how it wags."
      },
      {
        "src": "/assets/notes/tail-wag-2.webp",
        "alt": "A dog trots up to you. Tail going."
      },
      {
        "src": "/assets/notes/tail-wag-3.webp",
        "alt": "“Aww, he’s friendly!” Maybe not."
      }
    ],
    "sources": [
      {
        "name": "AVSAB, Dogs’ Tails Tell Tales",
        "url": "https://avsab.org/dogs-tails-tell-tales-lets-listen/"
      },
      {
        "name": "VCA Animal Hospitals",
        "url": "https://vcahospitals.com/aviara/know-your-pet/interpreting-tail-wags-in-dogs"
      },
      {
        "name": "ASPCA, Dog Bite Prevention",
        "url": "https://www.aspca.org/pet-care/dog-care/dog-bite-prevention"
      }
    ]
  },
  {
    "topic": "Start with the label.",
    "slides": [
      {
        "src": "/assets/notes/premium-label-1.webp",
        "alt": "“Premium” pet food? Says who? There’s no rule for that word."
      },
      {
        "src": "/assets/notes/premium-label-2.webp",
        "alt": "Two bags. One says “premium.” It costs more."
      },
      {
        "src": "/assets/notes/premium-label-3.webp",
        "alt": "So what did you pay extra for? Maybe better food. Maybe just the word."
      }
    ],
    "sources": [
      {
        "name": "Virginia Tech Extension, FST-434",
        "url": "https://pubs.ext.vt.edu/FST/fst-434/fst-434.html"
      },
      {
        "name": "Extension Foundation, Pet Food Labels",
        "url": "https://companion-animals.extension.org/?p=96"
      }
    ]
  }
];

  // The first note goes up on Instagram Monday January 4, 2027, noon Eastern.
  // From that Monday the featured note changes weekly, in posting order.
  var FIRST_POST = Date.UTC(2027, 0, 4, 17, 0);
  var FIRST_MONDAY = Date.UTC(2027, 0, 4, 5, 0);
  var now = Date.now();

  function byId(id) { return document.getElementById(id); }

  var week = Math.max(0, Math.floor((now - FIRST_MONDAY) / 604800000)) % NOTES.length;
  if (week > 0) {
    var note = NOTES[week];
    byId('note-topic').textContent = note.topic;
    var imgs = byId('note-slides').querySelectorAll('img');
    note.slides.forEach(function (s, i) { imgs[i].src = s.src; imgs[i].alt = s.alt; });
    var box = byId('note-sources');
    box.textContent = '';
    note.sources.forEach(function (s) {
      var a = document.createElement('a');
      a.href = s.url;
      a.textContent = s.name;
      a.style.padding = '10px 0';
      box.appendChild(a);
    });
  }

  // Until the first post is up, don't send people to an empty profile to "keep reading".
  if (now < FIRST_POST) {
    byId('more-title').textContent = 'The rest lands on Instagram January 4.';
    byId('more-link').textContent = 'Follow along →';
    byId('notes-link').textContent = 'Follow @lazopet.co';
  }

  // ---- Waitlist ----------------------------------------------------------
  // The keys are Supabase publishable keys: public by design. All they allow here
  // is join_waitlist(), which can add an email but never read the list.
  // Add ?env=dev to the address to test against the dev project.
  var PROD = { url: 'https://cwwfinpmfmxogmuqzjif.supabase.co', key: 'sb_publishable_xzQa3pOQyA9iQ29mBkj5DA_rTnoNz3k' };
  var DEV = { url: 'https://yhqgwndmefuxzrdgnbmp.supabase.co', key: 'sb_publishable_LGChILfAg0cJR5ORnJoyRg_daJXZORe' };
  var api = new URLSearchParams(location.search).get('env') === 'dev' ? DEV : PROD;

  var form = byId('waitlist');
  var error = byId('waitlist-error');
  var button = form.querySelector('button');

  function done() {
    form.hidden = true;
    byId('waitlist-done').hidden = false;
    byId('waitlist-done').focus();
  }
  function fail(message) {
    error.textContent = message;
    button.disabled = false;
    button.textContent = 'Join the list';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (button.disabled) return;
    error.textContent = '';
    var email = form.elements.email.value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      fail('That email doesn’t look right. Check it and try again.');
      form.elements.email.focus();
      return;
    }
    if (form.elements.website.value) { done(); return; } // hidden field: only bots fill it
    button.disabled = true;
    button.textContent = 'Joining…';
    fetch(api.url + '/rest/v1/rpc/join_waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: api.key },
      body: JSON.stringify({ p_email: email })
    }).then(function (res) {
      if (res.ok) return done();
      if (res.status === 400) return fail('That email doesn’t look right. Check it and try again.');
      if (res.status === 429) return fail('Too many tries. Give it a minute and try again.');
      fail('Something went wrong on our side. Please try again in a bit.');
    }).catch(function () {
      fail('We couldn’t connect. Check your internet and try again.');
    });
  });
})();
