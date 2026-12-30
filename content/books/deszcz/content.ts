import type { Book } from '@/types/book';

const deszcz: Book = {
  book: {
    title: 'Deszczowy dzień',
    pages: [
      {
        sentences: ['Dziś pada deszcz.'],
        image: require('./page-01.jpg'),
      },
      {
        sentences: ['Fela ma kalosze i parasol.'],
        image: require('./page-02.jpg'),
      },
      {
        sentences: ['Olek widzi kałuże.'],
        image: require('./page-03.jpg'),
      },
      {
        sentences: ['Fela skacze i głośno się śmieje.'],
        image: require('./page-04.jpg'),
      },
      {
        sentences: ['Nagle Fela jest mokra.'],
        image: require('./page-05.jpg'),
      },
      {
        sentences: ['Mama suszy kalosze.'],
        image: require('./page-06.jpg'),
      },
      {
        sentences: ['Wszyscy piją mleko.'],
        image: require('./page-07.jpg'),
      },
    ],
  },
  words: [
    ['pada', 'deszcz', 'parasol'],
    ['kalosze', 'kałuże', 'skacze'],
    ['mokra', 'suszy', 'piją'],
  ],
  sentences: [
    ['Tata ma parasol.', 'Gdzie pada deszcz?', 'Olek niesie parasol.'],
    ['Bronka skacze w domu.', 'Gdzie są kalosze?', 'Tu są kałuże.'],
    ['Bronka jest mokra.', 'Tata suszy parasol.', 'Olek i Bronka piją mleko.'],
  ],
};

export default deszcz;
