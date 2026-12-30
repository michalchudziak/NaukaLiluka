import type { Book } from '@/types/book';

const wakacje: Book = {
  book: {
    title: 'Wakacje nad morzem',
    pages: [
      {
        sentences: ['Dziś Fela jedzie nad morze.'],
        image: require('./page-01.jpg'),
      },
      {
        sentences: ['Tu jest ciepły piasek.'],
        image: require('./page-02.jpg'),
      },
      {
        sentences: ['Fela buduje zamek.'],
        image: require('./page-03.jpg'),
      },
      {
        sentences: ['Gdzie jest zamek?'],
        image: require('./page-04.jpg'),
      },
      {
        sentences: ['Tu jest morze.'],
        image: require('./page-05.jpg'),
      },
      {
        sentences: ['Tata buduje duży zamek.'],
        image: require('./page-06.jpg'),
      },
      {
        sentences: ['Fela wraca do domu i śpi.'],
        image: require('./page-07.jpg'),
      },
    ],
  },
  words: [
    ['Dziś', 'jedzie', 'nad'],
    ['morze', 'piasek', 'ciepły'],
    ['buduje', 'duży', 'zamek'],
  ],
  sentences: [
    ['Dziś tata jest w domu.', 'Olek jedzie do domu.', 'Kto jedzie do lasu?'],
    ['Mama jedzie nad morze.', 'Gdzie jest piasek?', 'Dziś piasek jest ciepły.'],
    ['Olek buduje duży zamek.', 'Kto buduje zamek?', 'Bronka też buduje zamek.'],
  ],
};

export default wakacje;
