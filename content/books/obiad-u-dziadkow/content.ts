import type { Book } from '@/types/book';

const obiadUDziadkow: Book = {
  book: {
    title: 'Obiad u dziadków',
    pages: [
      {
        sentences: ['Dziś Fela jedzie do dziadków.'],
        image: require('./page-01.jpg'),
      },
      {
        sentences: ['Babcia gotuje zupę.'],
        image: require('./page-02.jpg'),
      },
      {
        sentences: ['Dziadek kroi chleb.'],
        image: require('./page-03.jpg'),
      },
      {
        sentences: ['Kto idzie do dziadków?'],
        image: require('./page-04.jpg'),
      },
      {
        sentences: ['To są Olek i Bronka.'],
        image: require('./page-05.jpg'),
      },
      {
        sentences: ['Wszyscy jedzą zupę i chleb.'],
        image: require('./page-06.jpg'),
      },
      {
        sentences: ['Dziadek siedzi i cicho śpi.'],
        image: require('./page-07.jpg'),
      },
    ],
  },
  words: [
    ['dziadków', 'Babcia', 'gotuje'],
    ['zupę', 'Dziadek', 'kroi'],
    ['chleb', 'Wszyscy', 'jedzą'],
  ],
  sentences: [
    ['Babcia gotuje w domu.', 'Olek jedzie do dziadków.', 'Babcia ma kwiaty.'],
    ['Mama gotuje zupę.', 'Dziadek czyta książkę.', 'Kto kroi marchewkę?'],
    ['Babcia kroi chleb.', 'Wszyscy są w domu.', 'Wszyscy jedzą zupę.'],
  ],
};

export default obiadUDziadkow;
