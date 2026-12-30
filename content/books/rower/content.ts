import type { Book } from '@/types/book';

const rower: Book = {
  book: {
    title: 'Rower',
    pages: [
      {
        sentences: ['Dziś Fela ma rower.'],
        image: require('./page-01.jpg'),
      },
      {
        sentences: ['Mama niesie czerwony kask.'],
        image: require('./page-02.jpg'),
      },
      {
        sentences: ['Fela uczy się jeździć.'],
        image: require('./page-03.jpg'),
      },
      {
        sentences: ['Tata biegnie i trzyma rower.'],
        image: require('./page-04.jpg'),
      },
      {
        sentences: ['Nagle Fela jedzie sama.'],
        image: require('./page-05.jpg'),
      },
      {
        sentences: ['Wszyscy biją brawo.'],
        image: require('./page-06.jpg'),
      },
    ],
  },
  words: [
    ['rower', 'czerwony', 'kask'],
    ['uczy', 'jeździć', 'trzyma'],
    ['sama', 'biją', 'brawo'],
  ],
  sentences: [
    ['Olek ma rower.', 'Gdzie jest kask?', 'Bronka kupuje czerwony rower.'],
    ['Dziadek trzyma parasol.', 'Olek uczy się jeździć.', 'Kto trzyma rower?'],
    ['Bronka sama niesie kosz.', 'Mama i tata biją brawo.', 'Fela sama czyta książkę.'],
  ],
};

export default rower;
