import type { Book } from '@/types/book';

const rodzina: Book = {
  book: {
    title: 'Rodzina Feli',
    pages: [
      {
        sentences: ['To jest Fela.'],
        image: require('./page-01.jpg'),
      },
      {
        sentences: ['Gdzie są mama i tata?'],
        image: require('./page-02.jpg'),
      },
      {
        sentences: ['Tu jest mama.'],
        image: require('./page-03.jpg'),
      },
      {
        sentences: ['Gdzie jest tata?'],
        image: require('./page-04.jpg'),
      },
      {
        sentences: ['To jest tata.'],
        image: require('./page-05.jpg'),
      },
      {
        sentences: ['Tu są mama, tata i Fela.'],
        image: require('./page-06.jpg'),
      },
    ],
  },
  words: [
    ['To', 'jest', 'Fela'],
    ['Gdzie', 'mama', 'tata'],
    ['Tu', 'są', 'i'],
  ],
  sentences: [
    [],
    ['Gdzie jest Fela?', 'Gdzie jest mama?', 'To jest mama.'],
    ['Tu jest Fela.', 'Tu jest tata.', 'Tu są Fela i mama.'],
  ],
};

export default rodzina;
