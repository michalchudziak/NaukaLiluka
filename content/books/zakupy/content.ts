import type { Book } from '@/types/book';

const zakupy: Book = {
  book: {
    title: 'Zakupy',
    pages: [
      {
        sentences: ['Mama i Fela są w sklepie.'],
        image: require('./page-01.jpg'),
      },
      {
        sentences: ['Fela ma duży kosz.'],
        image: require('./page-02.jpg'),
      },
      {
        sentences: ['Mama kupuje mleko i chleb.'],
        image: require('./page-03.jpg'),
      },
      {
        sentences: ['Tu są słodkie jabłka.'],
        image: require('./page-04.jpg'),
      },
      {
        sentences: ['Mama płaci, Fela niesie mleko.'],
        image: require('./page-05.jpg'),
      },
      {
        sentences: ['Wszyscy razem jedzą jabłka.'],
        image: require('./page-06.jpg'),
      },
    ],
  },
  words: [
    ['sklepie', 'kupuje', 'mleko'],
    ['jabłka', 'słodkie', 'kosz'],
    ['płaci', 'niesie', 'razem'],
  ],
  sentences: [
    ['Tata kupuje mleko.', 'Olek jest w sklepie.', 'Kto kupuje chleb?'],
    ['Bronka ma słodkie jabłka.', 'Gdzie jest kosz?', 'Babcia kupuje jabłka.'],
    ['Tata niesie kosz.', 'Dziadek płaci w sklepie.', 'Wszyscy są razem w domu.'],
  ],
};

export default zakupy;
