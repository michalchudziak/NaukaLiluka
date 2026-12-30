import type { Book } from '@/types/book';

const piknik: Book = {
  book: {
    title: 'Piknik',
    pages: [
      {
        sentences: ['Dziś świeci słońce.'],
        image: require('./page-01.jpg'),
      },
      {
        sentences: ['Tata niesie duży kosz.'],
        image: require('./page-02.jpg'),
      },
      {
        sentences: ['Fela siedzi na kocu.'],
        image: require('./page-03.jpg'),
      },
      {
        sentences: ['Olek ma kanapki i sok.'],
        image: require('./page-04.jpg'),
      },
      {
        sentences: ['Gdzie są kanapki?'],
        image: require('./page-05.jpg'),
      },
      {
        sentences: ['Fela widzi małe mrówki.'],
        image: require('./page-06.jpg'),
      },
      {
        sentences: ['Dziś mrówki też mają piknik.'],
        image: require('./page-07.jpg'),
      },
    ],
  },
  words: [
    ['piknik', 'kocu', 'słońce'],
    ['świeci', 'kanapki', 'sok'],
    ['mrówki', 'małe', 'mają'],
  ],
  sentences: [
    ['Gdzie jest piknik?', 'Bronka śpi na kocu.', 'Fela widzi słońce.'],
    ['Mama ma kanapki.', 'Kto kupuje sok?', 'Dziś słońce świeci w parku.'],
    ['Gdzie są mrówki?', 'Olek i Bronka mają sok.', 'Tu są małe kwiaty.'],
  ],
};

export default piknik;
