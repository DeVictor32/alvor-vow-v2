/* ============================================================
   VOW — Wedding Photography Website Template
   by ALVOR

   ★ YOU ONLY EDIT THIS CONFIG ★
   Change what is between the quotes. Keep every comma.
   ============================================================ */

const CONFIG = {

  defaultLanguage: "en",

  /* — The photographer — */
  photographer: {
    name: "Sofia Almeida",
    role: "Wedding Photography · Europe",
    email: "hello@sofiaalmeida.com",
    instagram: "https://instagram.com/"
  },

  /* — The opening photograph and the line under the name — */
  hero: {
    photo: "images/hero.jpg",
    line: {
      en: "your story, beautifully told",
      fr: "votre histoire, magnifiquement racontée"
    }
  },
  bandPhoto: "images/band.jpg",
  /* — The stories — up to 12 photos each.
     aspect: "tall", "wide" or "square" is the shape
     of the photo in the gallery. — */
stories: [
  {
    id: "elise-marc",
    couple: "Élise & Marc",
    place: "Brussels",
    photos: [
      { file: "images/story-1-photo-1.jpg", description: "The vows", aspect: "tall" },
      { file: "images/story-1-photo-2.jpg", description: "Under the colonnade", aspect: "wide" },
      { file: "images/story-1-photo-3.jpg", description: "Her bouquet", aspect: "square" },
      { file: "images/story-1-photo-4.jpg", description: "Just married", aspect: "tall" },
      { file: "images/story-1-photo-5.jpg", description: "The rings", aspect: "square" },
      { file: "images/story-1-photo-6.jpg", description: "Golden hour", aspect: "wide" },
      { file: "images/story-1-photo-7.jpg", description: "The first dance", aspect: "tall" },
      { file: "images/story-1-photo-8.jpg", description: "Confetti", aspect: "square" }
    ]
  },
  {
    id: "emma-lucas",
    couple: "Emma & Lucas",
    place: "Provence",
    photos: [
      { file: "images/story-2-photo-1.jpg", description: "Lavender light", aspect: "wide" },
      { file: "images/story-2-photo-2.jpg", description: "The ceremony", aspect: "tall" },
      { file: "images/story-2-photo-3.jpg", description: "Her dress", aspect: "square" },
      { file: "images/story-2-photo-4.jpg", description: "The kiss", aspect: "tall" },
      { file: "images/story-2-photo-5.jpg", description: "The table", aspect: "wide" },
      { file: "images/story-2-photo-6.jpg", description: "A quiet minute", aspect: "square" },
      { file: "images/story-2-photo-7.jpg", description: "Dancing outside", aspect: "tall" },
      { file: "images/story-2-photo-8.jpg", description: "Sparklers", aspect: "square" }
    ]
  },
  {
    id: "anna-jules",
    couple: "Anna & Jules",
    place: "Paris",
    photos: [
      { file: "images/story-3-photo-1.jpg", description: "Morning in Paris", aspect: "tall" },
      { file: "images/story-3-photo-2.jpg", description: "The vows", aspect: "square" },
      { file: "images/story-3-photo-3.jpg", description: "By the Seine", aspect: "wide" },
      { file: "images/story-3-photo-4.jpg", description: "Her smile", aspect: "tall" },
      { file: "images/story-3-photo-5.jpg", description: "The cake", aspect: "square" },
      { file: "images/story-3-photo-6.jpg", description: "City lights", aspect: "wide" },
      { file: "images/story-3-photo-7.jpg", description: "The embrace", aspect: "tall" },
      { file: "images/story-3-photo-8.jpg", description: "Last dance", aspect: "square" }
    ]
  }
],

/* — The packages — "featured" is the one
     shown on the dark panel. — */
packages: [
  {
    name: "Essential",
    price: "From €1,450",
    featured: false,
    includes: [
      "6 hours of coverage",
      "Online gallery",
      "300+ edited photos"
    ]
  },
  {
    name: "Signature",
    price: "From €2,450",
    featured: true,
    includes: [
      "Full day, up to 10 hours",
      "Engagement session",
      "Fine-art album 30×30",
      "500+ edited photos"
    ]
  },
  {
    name: "Weekend",
    price: "From €3,950",
    featured: false,
    includes: [
      "Rehearsal + wedding day",
      "Second photographer",
      "Luxury album + prints"
    ]
  }
],

/* — About the photographer — */
about: {
  photo: "images/about.jpg",
  heading: "I photograph weddings the way they feel.",
  text: "Based in Brussels and travelling across Europe, I blend editorial composition with honest, unposed moments. No stiff poses, no interruptions — just light, emotion and the people you love most."
},

/* — Kind words — */
testimonials: [
  {
    quote: "She didn't just photograph our wedding. She gave us back the feeling of it.",
    names: "Élise & Marc"
  },
  {
    quote: "Calm, invisible, and somehow everywhere at once. Every frame looks like a film still.",
    names: "Anna & Jules"
  }
],

/* — The words of the site itself, in both languages.
     The photographer's own content above is written
     once, in her language. Only this block is bilingual. — */
texts: {
  en: {
    navStories: "Stories",
    navAbout: "About",
    navPackages: "Packages",
    navFaq: "Questions",
    navContact: "Contact",
    scroll: "Scroll",
    manifesto: "Real weddings, quietly cinematic.",
    storiesTitle: "Selected Stories",
    storiesHeading: "Every couple, a film of its own.",
    allStories: "All stories",
    bandLine: "and then, the party",
    aboutLabel: "Bonjour",
    packagesTitle: "Packages",
    packagesHeading: "Choose your coverage.",
    mostLoved: "Most loved",
    kindWordsTitle: "Kind Words",
    faqTitle: "Questions",
    faqHeading: "Before your date.",
    contactTitle: "Contact",
    contactHeading: "Tell me about your day.",
    formNames: "Your names",
    formEmail: "Email",
    formDate: "Wedding date",
    formVenue: "Venue / city",
    formMessage: "Your story so far",
    formSend: "Send",
    formNote: "I reply within 48 hours.",
    formError: "Please add your names, a valid email and a few words about your day.",
    formSuccess: "Thank you — your message is on its way. I reply within 48 hours.",
    lightboxClose: "Close",
    lightboxPrev: "Previous photo",
    lightboxNext: "Next photo",
    faq: [
      {
        question: "Do you travel for weddings?",
        answer: "Yes, across Europe. Travel within Belgium is included; for destination weddings I simply add transport and one night of accommodation."
      },
      {
        question: "When do we receive our photos?",
        answer: "A preview gallery within one week, and your full edited gallery within six weeks."
      },
      {
        question: "How do we reserve our date?",
        answer: "Send the form below. I reply within 48 hours with availability and a proposal. A signed contract and a 30% retainer reserve your date."
      },
      {
        question: "How many photos do we receive?",
        answer: "300 or more on a half day, 500 or more on a full day — every image edited, in colour, with a selection in black and white."
      },
      {
        question: "Can we meet before the wedding?",
        answer: "Of course. We can talk by video call or meet in Brussels — and the Signature package includes an engagement session, so we arrive at your day already knowing each other."
      }
    ]
  },

  fr: {
  navStories: "Histoires",
  navAbout: "À propos",
  navPackages: "Formules",
  navFaq: "Questions",
  navContact: "Contact",
  scroll: "Défiler",
  manifesto: "Des mariages réels, doucement cinématographiques.",
  storiesTitle: "Histoires sélectionnées",
  storiesHeading: "Chaque couple, un film à lui.",
  allStories: "Toutes les histoires",
  bandLine: "et puis, la fête",
  aboutLabel: "Bonjour",
  packagesTitle: "Formules",
  packagesHeading: "Choisissez votre couverture.",
  mostLoved: "Le préféré",
  kindWordsTitle: "Mots doux",
  faqTitle: "Questions",
  faqHeading: "Avant le grand jour.",
  contactTitle: "Contact",
  contactHeading: "Parlez-moi de votre journée.",
  formNames: "Vos noms",
  formEmail: "E-mail",
  formDate: "Date du mariage",
  formVenue: "Lieu / ville",
  formMessage: "Votre histoire jusqu'ici",
  formSend: "Envoyer",
  formNote: "Je réponds sous 48 heures.",
  formError: "Ajoutez vos noms, un e-mail valide et quelques mots sur votre journée.",
  formSuccess: "Merci — votre message est en route. Je réponds sous 48 heures.",
  lightboxClose: "Fermer",
  lightboxPrev: "Photo précédente",
  lightboxNext: "Photo suivante",
  faq: [
    {
      question: "Vous déplacez-vous pour les mariages ?",
      answer: "Oui, partout en Europe. Les déplacements en Belgique sont inclus ; pour un mariage à l'étranger, j'ajoute simplement le transport et une nuit d'hébergement."
    },
    {
      question: "Quand recevons-nous nos photos ?",
      answer: "Une galerie d'aperçu sous une semaine, et votre galerie complète retouchée sous six semaines."
    },
    {
      question: "Comment réserver notre date ?",
      answer: "Envoyez le formulaire ci-dessous. Je réponds sous 48 heures avec mes disponibilités et une proposition. Un contrat signé et un acompte de 30 % réservent votre date."
    },
    {
      question: "Combien de photos recevons-nous ?",
      answer: "300 ou plus pour une demi-journée, 500 ou plus pour une journée complète — chaque image retouchée, en couleur, avec une sélection en noir et blanc."
    },
    {
      question: "Pouvons-nous nous rencontrer avant le mariage ?",
      answer: "Bien sûr. Nous pouvons échanger en appel vidéo ou nous rencontrer à Bruxelles — et la formule Signature inclut une séance engagement, pour arriver à votre journée en se connaissant déjà."
    }
  ]
}
}

};


/* ============================================================
   THE ENGINE — you never need to touch below this line.
   ============================================================ */

let currentLanguage = CONFIG.defaultLanguage;

function texts() {
  return CONFIG.texts[currentLanguage];
}

function applyLanguage() {
  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    const key = element.getAttribute("data-i18n");
    if (texts()[key]) {
      element.textContent = texts()[key];
    }
  });
  document.querySelectorAll(".lang-switch button").forEach(function (button) {
    button.classList.toggle("active", button.getAttribute("data-lang") === currentLanguage);
  });
  document.getElementById("heroLine").textContent = CONFIG.hero.line[currentLanguage];
  buildFaq();
  buildStories();
  buildPackages();
}

function fillIdentity() {
  document.getElementById("brandName").textContent = CONFIG.photographer.name;
  document.getElementById("heroName").textContent = CONFIG.photographer.name;
  const heroPhoto = document.getElementById("heroPhoto");
  heroPhoto.src = CONFIG.hero.photo;
  heroPhoto.alt = CONFIG.photographer.name;
}

let activeStory = "all";
let lightboxPhotos = [];
let lightboxIndex = 0;

function collectLightboxPhotos() {
  lightboxPhotos = [];
  CONFIG.stories.forEach(function (story) {
    if (activeStory === "all" || activeStory === story.id) {
      story.photos.forEach(function (photo) {
        lightboxPhotos.push(photo);
      });
    }
  });
}

function buildStories() {
  const indexBox = document.getElementById("storyIndex");
  const feed = document.getElementById("storyFeed");
  indexBox.innerHTML = "";
  feed.innerHTML = "";

  const allButton = document.createElement("button");
  allButton.type = "button";
  allButton.className = "story-link" + (activeStory === "all" ? " active" : "");
  allButton.textContent = texts().allStories;
  allButton.addEventListener("click", function () {
    setActiveStory("all");
  });
  indexBox.appendChild(allButton);

  CONFIG.stories.forEach(function (story) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "story-link" + (activeStory === story.id ? " active" : "");

    const coupleSpan = document.createElement("span");
    coupleSpan.className = "story-link-couple";
    coupleSpan.textContent = story.couple;
    const placeSpan = document.createElement("span");
    placeSpan.className = "story-link-place";
    placeSpan.textContent = story.place;
    button.appendChild(coupleSpan);
    button.appendChild(placeSpan);
    button.addEventListener("click", function () {
      setActiveStory(story.id);
    });
    indexBox.appendChild(button);

    const block = document.createElement("article");
    block.className = "story-block";
    if (activeStory !== "all" && activeStory !== story.id) {
      block.style.display = "none";
    }

    const head = document.createElement("div");
    head.className = "story-head reveal";
    const coupleTitle = document.createElement("h3");
    coupleTitle.className = "story-couple";
    coupleTitle.textContent = story.couple;
    const placeLine = document.createElement("p");
    placeLine.className = "story-place";
    placeLine.textContent = story.place;
    head.appendChild(coupleTitle);
    head.appendChild(placeLine);
    block.appendChild(head);

    const grid = document.createElement("div");
    grid.className = "story-grid";
    story.photos.forEach(function (photo, photoIndex) {
      const tile = document.createElement("figure");
      tile.className = "photo-tile span-" + photo.aspect + (photoIndex === 0 ? " arch" : "") + " reveal";
      const image = document.createElement("img");
      image.src = photo.file;
      image.alt = photo.description;
      image.loading = "lazy";
      const caption = document.createElement("figcaption");
      caption.textContent = photo.description;
      tile.appendChild(image);
      tile.appendChild(caption);
      tile.addEventListener("click", function () {
        openLightboxFromTile(photo);
      });
      grid.appendChild(tile);
    });
    block.appendChild(grid);
    feed.appendChild(block);
  });

  collectLightboxPhotos();
  observeReveals();
}

function setActiveStory(storyId) {
  activeStory = storyId;
  buildStories();
  document.getElementById("stories").scrollIntoView({ behavior: "smooth" });
}

function openLightboxFromTile(photo) {
  lightboxIndex = lightboxPhotos.indexOf(photo);
  if (lightboxIndex < 0) {
    lightboxIndex = 0;
  }
  openLightbox();
}

function buildAbout() {
  const photo = document.getElementById("aboutPhoto");
  photo.src = CONFIG.about.photo;
  photo.alt = CONFIG.photographer.name;
  document.getElementById("aboutHeading").textContent = CONFIG.about.heading;
  document.getElementById("aboutBody").textContent = CONFIG.about.text;
  document.getElementById("aboutSignature").textContent = CONFIG.photographer.name;
  document.getElementById("bandPhoto").src = CONFIG.bandPhoto;
  document.getElementById("footerName").textContent = CONFIG.photographer.name;
  document.getElementById("footerRole").textContent = CONFIG.photographer.role;
}

function buildPackages() {
  const list = document.getElementById("packageList");
  list.innerHTML = "";
  CONFIG.packages.forEach(function (pack) {
    const row = document.createElement("article");
    row.className = "package-row reveal" + (pack.featured ? " featured" : "");

    const name = document.createElement("h3");
    name.className = "package-name";
    name.textContent = pack.name;
    if (pack.featured) {
      const badge = document.createElement("span");
      badge.className = "package-badge";
      badge.textContent = texts().mostLoved;
      name.appendChild(badge);
    }

    const price = document.createElement("p");
    price.className = "package-price";
    price.textContent = pack.price;

    const includes = document.createElement("ul");
    includes.className = "package-includes";
    pack.includes.forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      includes.appendChild(li);
    });

    row.appendChild(name);
    row.appendChild(price);
    row.appendChild(includes);
    list.appendChild(row);
  });
}

function buildWords() {
  const list = document.getElementById("wordList");
  list.innerHTML = "";
  CONFIG.testimonials.forEach(function (word) {
    const block = document.createElement("blockquote");
    block.className = "word reveal";
    const quote = document.createElement("p");
    quote.className = "word-quote";
    quote.textContent = "“" + word.quote + "”";
    const names = document.createElement("cite");
    names.className = "word-names";
    names.textContent = word.names;
    block.appendChild(quote);
    block.appendChild(names);
    list.appendChild(block);
  });
}

function buildFaq() {
  const list = document.getElementById("faqList");
  list.innerHTML = "";
  texts().faq.forEach(function (item) {
    const details = document.createElement("details");
    details.className = "faq-item reveal";
    details.name = "faq";
    const summary = document.createElement("summary");
    summary.textContent = item.question;
    const answer = document.createElement("p");
    answer.className = "faq-answer";
    answer.textContent = item.answer;
    details.appendChild(summary);
    details.appendChild(answer);
    list.appendChild(details);
  });
  observeReveals();
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const names = document.getElementById("fieldNames").value.trim();
    const email = document.getElementById("fieldEmail").value.trim();
    const date = document.getElementById("fieldDate").value.trim();
    const venue = document.getElementById("fieldVenue").value.trim();
    const message = document.getElementById("fieldMessage").value.trim();
    const feedback = document.getElementById("formFeedback");

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!names || !emailOk || !message) {
      feedback.textContent = texts().formError;
      feedback.className = "form-feedback error";
      return;
    }

    const subject = encodeURIComponent("Wedding enquiry — " + names);
    const body = encodeURIComponent(
      "Names: " + names + "\n" +
      "Email: " + email + "\n" +
      "Wedding date: " + date + "\n" +
      "Venue / city: " + venue + "\n\n" +
      message
    );
    feedback.textContent = texts().formSuccess;
    feedback.className = "form-feedback success";
    window.location.href = "mailto:" + CONFIG.photographer.email + "?subject=" + subject + "&body=" + body;
  });
}

function openLightbox() {
  showLightboxPhoto();
  document.getElementById("lightbox").classList.add("open");
  document.getElementById("lightbox").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
  document.getElementById("lightbox").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showLightboxPhoto() {
  const photo = lightboxPhotos[lightboxIndex];
  if (!photo) {
    return;
  }
  const image = document.getElementById("lightboxImage");
  image.src = photo.file;
  image.alt = photo.description;
  document.getElementById("lightboxCaption").textContent = photo.description;
  document.getElementById("lightboxCounter").textContent = (lightboxIndex + 1) + " / " + lightboxPhotos.length;
  document.getElementById("lightboxClose").setAttribute("aria-label", texts().lightboxClose);
  document.getElementById("lightboxPrev").setAttribute("aria-label", texts().lightboxPrev);
  document.getElementById("lightboxNext").setAttribute("aria-label", texts().lightboxNext);
}

function nextLightboxPhoto() {
  lightboxIndex = (lightboxIndex + 1) % lightboxPhotos.length;
  showLightboxPhoto();
}

function prevLightboxPhoto() {
  lightboxIndex = (lightboxIndex - 1 + lightboxPhotos.length) % lightboxPhotos.length;
  showLightboxPhoto();
}

function setupLightbox() {
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxNext").addEventListener("click", nextLightboxPhoto);
  document.getElementById("lightboxPrev").addEventListener("click", prevLightboxPhoto);
  document.getElementById("lightbox").addEventListener("click", function (event) {
    if (event.target === this) {
      closeLightbox();
    }
  });
  document.addEventListener("keydown", function (event) {
    if (!document.getElementById("lightbox").classList.contains("open")) {
      return;
    }
    if (event.key === "Escape") {
      closeLightbox();
    }
    if (event.key === "ArrowRight") {
      nextLightboxPhoto();
    }
    if (event.key === "ArrowLeft") {
      prevLightboxPhoto();
    }
  });
  let touchStartX = 0;
  document.getElementById("lightbox").addEventListener("touchstart", function (event) {
    touchStartX = event.changedTouches[0].screenX;
  });
  document.getElementById("lightbox").addEventListener("touchend", function (event) {
    const distance = event.changedTouches[0].screenX - touchStartX;
    if (distance > 50) {
      prevLightboxPhoto();
    }
    if (distance < -50) {
      nextLightboxPhoto();
    }
  });
}

let revealObserver = null;

function observeReveals() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  document.querySelectorAll(".reveal:not(.visible)").forEach(function (element) {
    revealObserver.observe(element);
  });
}

function setupHeaderAndParallax() {
  const header = document.getElementById("siteHeader");
  const heroPhoto = document.querySelector(".hero-photo img");
  window.addEventListener("scroll", function () {
    const scrolled = window.scrollY;
    header.classList.toggle("scrolled", scrolled > window.innerHeight * 0.72);
    if (scrolled < window.innerHeight) {
      heroPhoto.style.transform = "translateY(" + scrolled * 0.22 + "px)";
    }
  }, { passive: true });
}

function setupLanguageSwitch() {
  document.querySelectorAll(".lang-switch button").forEach(function (button) {
    button.addEventListener("click", function () {
      currentLanguage = button.getAttribute("data-lang");
      applyLanguage();
    });
  });
}

/* — Ignition — */
fillIdentity();
buildAbout();
buildStories();
buildPackages();
buildWords();
buildFaq();
applyLanguage();
setupContactForm();
setupLightbox();
setupHeaderAndParallax();
setupLanguageSwitch();
setupBackToTop();
observeReveals();

function setupBackToTop() {
  const button = document.getElementById("backToTop");
  window.addEventListener("scroll", function () {
    button.classList.toggle("show", window.scrollY > window.innerHeight * 0.9);
  }, { passive: true });
  button.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}