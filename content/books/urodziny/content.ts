import type { Book } from '@/types/book';

const urodziny: Book = {
  book: {
    title: 'Urodziny Feli',
    pages: [
      {
        sentences: ['Dziś są urodziny Feli.'],
        image: require('./page-01.jpg'),
      },
      {
        sentences: ['Babcia niesie smaczne ciasto.'],
        image: require('./page-02.jpg'),
      },
      {
        sentences: ['Olek ma prezent dla Feli.'],
        image: require('./page-03.jpg'),
      },
      {
        sentences: ['Fela ma cztery lata.'],
        image: require('./page-04.jpg'),
      },
      {
        sentences: ['Fela zdmuchuje świeczki.'],
        image: require('./page-05.jpg'),
      },
      {
        sentences: ['To są wesołe urodziny.'],
        image: require('./page-06.jpg'),
      },
    ],
  },
  words: [
    ['urodziny', 'Feli', 'prezent'],
    ['dla', 'cztery', 'lata'],
    ['zdmuchuje', 'świeczki', 'wesołe'],
  ],
  sentences: [
    ['Gdzie jest prezent?', 'Bronka kupuje prezent.', 'Dziś mama ma urodziny.'],
    ['Olek ma cztery lata.', 'Tata ma cztery jabłka.', 'Dziadek ma prezent dla Feli.'],
    ['Kto zdmuchuje świeczki?', 'Mama kupuje świeczki.', 'Gdzie są świeczki?'],
  ],
};

export default urodziny;
