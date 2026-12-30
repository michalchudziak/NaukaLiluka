import type { Book } from '@/types/book';

const muzyka: Book = {
  book: {
    title: 'Domowy koncert',
    pages: [
      {
        sentences: ['Dziś w domu jest koncert.'],
        image: require('./page-01.jpg'),
      },
      {
        sentences: ['Olek gra na bębnie.'],
        image: require('./page-02.jpg'),
      },
      {
        sentences: ['Tata głośno gra na trąbce.'],
        image: require('./page-03.jpg'),
      },
      {
        sentences: ['Bronka tańczy, Fela się śmieje.'],
        image: require('./page-04.jpg'),
      },
      {
        sentences: ['Nagle Fela jest zmęczona.'],
        image: require('./page-05.jpg'),
      },
      {
        sentences: ['Mama cicho śpiewa.'],
        image: require('./page-06.jpg'),
      },
      {
        sentences: ['Fela zasypia w łóżku.'],
        image: require('./page-07.jpg'),
      },
    ],
  },
  words: [
    ['gra', 'bębnie', 'tańczy'],
    ['śpiewa', 'trąbce', 'koncert'],
    ['zmęczona', 'zasypia', 'łóżku'],
  ],
  sentences: [
    ['Dziadek gra na bębnie.', 'Kto tańczy w domu?', 'Babcia tańczy w kuchni.'],
    ['Mama śpiewa w kuchni.', 'Gdzie jest koncert?', 'Kto gra na trąbce?'],
    ['Bronka jest zmęczona.', 'Olek zasypia w domu.', 'Tata śpi w łóżku.'],
  ],
};

export default muzyka;
