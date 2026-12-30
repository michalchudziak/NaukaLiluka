import type { Book } from '@/types/book';

const dom: Book = {
  book: {
    title: 'Fela w domu',
    pages: [
      {
        sentences: ['Fela siedzi w domu.'],
        image: require('./page-01.jpg'),
      },
      {
        sentences: ['Gdzie są Olek i Bronka?'],
        image: require('./page-02.jpg'),
      },
      {
        sentences: ['Tu są Olek i Bronka.'],
        image: require('./page-03.jpg'),
      },
      {
        sentences: ['Mama czyta książkę.'],
        image: require('./page-04.jpg'),
      },
      {
        sentences: ['Bronka siedzi i słucha.'],
        image: require('./page-05.jpg'),
      },
      {
        sentences: ['Olek czyta, Fela słucha.'],
        image: require('./page-06.jpg'),
      },
    ],
  },
  words: [
    ['w', 'domu', 'siedzi'],
    ['Mama', 'czyta', 'książkę'],
    ['Olek', 'Bronka', 'słucha'],
  ],
  sentences: [
    ['Fela jest w domu.', 'Gdzie siedzi mama?', 'Tu siedzi tata.'],
    ['Mama siedzi w domu.', 'Fela czyta książkę.', 'Mama i tata są w domu.'],
    ['Olek siedzi w domu.', 'Bronka czyta książkę.', 'Mama czyta i tata słucha.'],
  ],
};

export default dom;
