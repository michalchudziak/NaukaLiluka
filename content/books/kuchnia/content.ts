import type { Book } from '@/types/book';

const kuchnia: Book = {
  book: {
    title: 'Kuchnia',
    pages: [
      {
        sentences: ['Mama piecze ciasto w kuchni.'],
        image: require('./page-01.jpg'),
      },
      {
        sentences: ['Olek niesie mąkę.'],
        image: require('./page-02.jpg'),
      },
      {
        sentences: ['Fela pomaga i miesza.'],
        image: require('./page-03.jpg'),
      },
      {
        sentences: ['Fela jest brudna i się śmieje.'],
        image: require('./page-04.jpg'),
      },
      {
        sentences: ['Mama też jest brudna.'],
        image: require('./page-05.jpg'),
      },
      {
        sentences: ['Wszyscy jedzą smaczne ciasto.'],
        image: require('./page-06.jpg'),
      },
    ],
  },
  words: [
    ['kuchni', 'piecze', 'ciasto'],
    ['pomaga', 'miesza', 'mąkę'],
    ['brudna', 'czysta', 'smaczne'],
  ],
  sentences: [
    ['Babcia piecze ciasto.', 'Tata jest w kuchni.', 'Kto piecze chleb?'],
    ['Olek pomaga w kuchni.', 'Bronka miesza zupę.', 'Mama kupuje mąkę.'],
    ['Bronka jest czysta.', 'Tu jest smaczne ciasto.', 'Kto ma smaczne jabłka?'],
  ],
};

export default kuchnia;
