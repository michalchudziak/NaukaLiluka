import type { Book } from '@/types/book';

const placZabaw: Book = {
  book: {
    title: 'Plac zabaw',
    pages: [
      {
        sentences: ['Fela bawi się na placu.'],
        image: require('./page-01.jpg'),
      },
      {
        sentences: ['Olek siedzi na huśtawce.'],
        image: require('./page-02.jpg'),
      },
      {
        sentences: ['Kto płacze w piaskownicy?'],
        image: require('./page-03.jpg'),
      },
      {
        sentences: ['Bronka siedzi i płacze.'],
        image: require('./page-04.jpg'),
      },
      {
        sentences: ['Fela buduje duży zamek.'],
        image: require('./page-05.jpg'),
      },
      {
        sentences: ['Bronka głośno się śmieje.'],
        image: require('./page-06.jpg'),
      },
      {
        sentences: ['Wszyscy razem są na zjeżdżalni.'],
        image: require('./page-07.jpg'),
      },
    ],
  },
  words: [
    ['bawi', 'się', 'na'],
    ['placu', 'huśtawce', 'zjeżdżalni'],
    ['piaskownicy', 'płacze', 'śmieje'],
  ],
  sentences: [
    ['Olek bawi się w domu.', 'Bronka bawi się w lesie.', 'Kto bawi się w ogrodzie?'],
    ['Mama jest na placu.', 'Tata siedzi na zjeżdżalni.', 'Kto jest na huśtawce?'],
    ['Olek głośno się śmieje.', 'Kto się śmieje?', 'Fela bawi się w piaskownicy.'],
  ],
};

export default placZabaw;
