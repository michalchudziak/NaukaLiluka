import type { Book } from '@/types/book';

const ogrod: Book = {
  book: {
    title: 'Ogród',
    pages: [
      {
        sentences: ['Fela jest w ogrodzie.'],
        image: require('./page-01.jpg'),
      },
      {
        sentences: ['Tata podlewa kwiaty.'],
        image: require('./page-02.jpg'),
      },
      {
        sentences: ['Fela siedzi i słucha.'],
        image: require('./page-03.jpg'),
      },
      {
        sentences: ['Kto je marchewkę?'],
        image: require('./page-04.jpg'),
      },
      {
        sentences: ['To jest Bronka.'],
        image: require('./page-05.jpg'),
      },
      {
        sentences: ['Fela też je marchewkę.'],
        image: require('./page-06.jpg'),
      },
    ],
  },
  words: [
    ['Tata', 'podlewa', 'kwiaty'],
    ['ogrodzie', 'rosną', 'też'],
    ['Kto', 'je', 'marchewkę'],
  ],
  sentences: [
    ['Mama podlewa kwiaty.', 'Tata siedzi w domu.', 'Gdzie są kwiaty?'],
    ['Tu rosną kwiaty.', 'Olek też jest w ogrodzie.', 'Mama siedzi w ogrodzie.'],
    ['Kto podlewa kwiaty?', 'Olek je marchewkę.', 'Kto jest w ogrodzie?'],
  ],
};

export default ogrod;
