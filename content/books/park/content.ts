import type { Book } from '@/types/book';

const park: Book = {
  book: {
    title: 'Spacer w parku',
    pages: [
      {
        sentences: ['Dziadek i Fela są w parku.'],
        image: require('./page-01.jpg'),
      },
      {
        sentences: ['Fela karmi kaczki.'],
        image: require('./page-02.jpg'),
      },
      {
        sentences: ['Dziadek siedzi i czyta książkę.'],
        image: require('./page-03.jpg'),
      },
      {
        sentences: ['Nagle wiatr zabiera czapkę.'],
        image: require('./page-04.jpg'),
      },
      {
        sentences: ['Fela szybko biegnie.'],
        image: require('./page-05.jpg'),
      },
      {
        sentences: ['Kto ma czapkę?'],
        image: require('./page-06.jpg'),
      },
      {
        sentences: ['Olek niesie czapkę.'],
        image: require('./page-07.jpg'),
      },
      {
        sentences: ['Dziadek głośno się śmieje.'],
        image: require('./page-08.jpg'),
      },
    ],
  },
  words: [
    ['parku', 'karmi', 'kaczki'],
    ['Nagle', 'wiatr', 'zabiera'],
    ['czapkę', 'biegnie', 'szybko'],
  ],
  sentences: [
    ['Bronka jest w parku.', 'Kto karmi kaczki?', 'Gdzie są kaczki?'],
    ['Dziś wiatr jest ciepły.', 'Nagle Fela głośno płacze.', 'Kto zabiera prezent?'],
    ['Olek szybko biegnie do domu.', 'Tata kupuje czapkę.', 'Nagle Bronka szybko biegnie.'],
  ],
};

export default park;
