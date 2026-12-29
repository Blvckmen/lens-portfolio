/* Through the Lens portfolio template. Copyright (c) 2026 Daniel Obeng, danielobeng.dev. MIT licence. */
/* This is the only file you need to edit. Keep the quotes and commas where they are.
   Odile Fenn is made up. The photos are real, and their photographers are listed in PHOTOS.md. */
window.PORTFOLIO = {
  name: 'Odile Fenn',
  intro: 'I photograph small things, close up, until they look enormous.',
  start: 'Look through the lens',
  engraving: 'Photographs  50 mm  1:1.4',          /* Follows your name around the front of the lens */
  cover: 'photos/jellyfish.jpg',                    /* What you see in the glass at first */
  colour: '#FF7F4A',                                /* The studio behind the lens */

  /* Your shoots. Each has a short id for its address, a name, a colour and a list of photos.
     colour  the paper the photo sits on once it's sharp. Light and dark both work.
     credit  only if somebody else took the photo. */
  shoots: [
    {
      id: 'petals', name: 'Petals', colour: '#F4C3D4',
      photos: [
        { file: 'photos/agave.jpg', title: 'Every leaf has a turn', alt: 'A blue-green agave seen from directly above', credit: 'Erol Ahmed' },
        { file: 'photos/hibiscus.jpg', title: 'After the rain', alt: 'A pale hibiscus flower covered in water drops', credit: 'Gabriele Motter' },
        { file: 'photos/yellow.jpg', title: 'Overdressed', alt: 'A bunch of yellow flowers against a dark wall', credit: 'Kelly Sikkema' },
        { file: 'photos/daisies.jpg', title: 'The tall ones', alt: 'White daisies standing in green grass', credit: 'Chaithanya Krishnan' }
      ]
    },
    {
      id: 'skin', name: 'Skin', colour: '#F0A63C',
      photos: [
        { file: 'photos/crocodile.jpg', title: 'Built to last', alt: 'A crocodile resting its head on pale rocks', credit: 'Nick Karvounis' },
        { file: 'photos/tiger.jpg', title: 'Off duty', alt: 'A tiger lying on a flat stone, looking at the camera', credit: 'Nick Karvounis' },
        { file: 'photos/hen.jpg', title: 'Sunday best', alt: 'A speckled hen with a red comb', credit: 'John Towner' },
        { file: 'photos/leopard.jpg', title: 'Coming down', alt: 'A leopard walking down a sloping tree trunk', credit: 'Hidde Rensink' }
      ]
    },
    {
      id: 'salt', name: 'Salt', colour: '#BFE1EE',
      photos: [
        { file: 'photos/jellyfish.jpg', title: 'No bones about it', alt: 'An orange jellyfish drifting in deep blue water', credit: 'Marat Gilyadzinov' },
        { file: 'photos/starfish.jpg', title: 'Handed over', alt: 'A starfish resting on an open palm', credit: 'Hoang Minh' },
        { file: 'photos/surf.jpg', title: 'White noise', alt: 'Green sea covered in patterns of foam', credit: 'Anna Popović' },
        { file: 'photos/wave.jpg', title: 'Inside voice', alt: 'The hollow of a breaking wave', credit: 'Tim Marshall' }
      ]
    },
    {
      id: 'ground', name: 'Ground', colour: '#7E2B1D',
      photos: [
        { file: 'photos/shaft.jpg', title: 'Eleven minutes a day', alt: 'A beam of sunlight falling into a red canyon', credit: 'Justin Luebke' },
        { file: 'photos/canyon.jpg', title: 'The way out', alt: 'A glowing gap between dark canyon walls', credit: 'Joe Gardner' },
        { file: 'photos/leaf.jpg', title: 'Nobody swept', alt: 'One yellow leaf on dark wooden boards', credit: 'Joshua Newton' },
        { file: 'photos/canopy.jpg', title: 'Lie down here', alt: 'Tall trees seen from the forest floor', credit: 'Angela Benito' }
      ]
    }
  ],

  about: {
    title: 'Hello, I\u2019m Odile',
    text: ['I trained as a watchmaker, which is mostly looking. Then somebody lent me a lens.', 'I work with brands, magazines and museums, in my studio or yours. I bring my own tweezers.'],
    facts: { Based: 'By the harbour', Shoots: 'Products, food, nature', Booking: 'From March' },
    email: 'odile@example.com',
    links: [{ name: 'Instagram', url: 'https://example.com' }]
  },

  /* A small "Design by Daniel Obeng" link in the menu. Change true to false to remove it. */
  credit: true
};
