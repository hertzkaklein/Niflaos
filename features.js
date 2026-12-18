// Change this list weekly or every other week. The first key opens on the cover.
// Keep old entries and their article destinations available for the archive.
window.niflaosFeatures = {
  cover: ['hyrax', 'lightning', 'mars'],
  highlights: ['heart', 'lightning'],
  // Optional cover changes, effective at midnight in New York on the given day.
  // Each row replaces the cover and both highlights until the next row.
  schedule: [
    // { from: '2027-01-01', cover: ['mars','hyrax','heart'], highlights: ['heart','lightning'] },
  ],
  // Supply approved destinations when available. Empty values hide unused controls.
  emailSignup: '', whatsapp: '', correctionsEmail: '',
  // For a discovery slider add a transparent detail illustration aligned to the base art, plus prompt, discovery and detailAlt. Omit detail for a single picture.
  // Update credit, creditUrl, license and licenseUrl whenever the source changes.
  stories: {
    hyrax: {
      series: 'Mystery creature', title: 'Who lives in the rocks?',
      hint: 'How do I climb steep rocks without slipping?',
      prompt: 'Slide right to see my foot up close',
      revealedPrompt: 'Up close · The gripping pad',
      detail: 'img/journal/grip.svg', detailAlt: 'Enlarged view of a soft foot pad pressed against uneven rock',
      discovery: 'My soft, rubbery foot pads grip the rock. Tiny glands keep the pads moist.',
      art: 'img/journal/rock.webp', alt: 'Engraving of a small furry animal perched on a rock',
      credit: 'Engraving after Charles J. Sharp',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Rock_hyrax_(Procavia_capensis).jpg',
      license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      link: '#creature', action: 'Solve the mystery', style: 'ink'
    },
    lightning: {
      series: 'Behind the Bracha', title: 'How hot is lightning?',
      hint: 'A flash lasts less than a second. How can it help feed a forest?',
      art: 'img/engravings/lightning.webp', alt: 'Lightning breaking through clouds under a starry sky',
      link: '#bracha', action: 'Explore lightning', style: 'storm'
    },
    mars: {
      series: '3D Explorer', title: 'Where did the rivers of Mars go?',
      hint: 'Turn back the clock on the red planet and look for traces of water.',
      art: 'img/hero-mars.jpg', alt: 'The red planet against the night sky',
      link: '#explore-3d', action: 'Explore Mars in 3D', style: 'space'
    },
    heart: {
      series: 'Asher Yatzar', title: 'Four Hollows, Four Doors',
      hint: 'How many times has your heart beaten today? Tap along with your pulse to find out.',
      art: 'img/engravings/heart.webp', alt: 'Anatomical illustration of a human heart',
      link: '#body', action: 'Count your heartbeats', style: 'ink'
    },
    leaf: { series: 'Experiment', title: 'Watch a leaf change color', link: '#try-leaf' },
    tree: { series: 'Field guide', title: 'Name that tree', link: '#try-tree' },
    sun: { series: 'Experiment', title: 'Design a sunflower', link: '#try-sun' },
    bee: { series: 'Experiment', title: 'Decode the bee dance', link: '#try-bee' },
    eye: { series: 'Experiment', title: 'Find your blind spot', link: '#try-eye' }
  }
};
