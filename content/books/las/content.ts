import type { Book } from '@/types/book';

const las: Book = {
  book: {
    title: 'Las',
    pages: [
      {
        sentences: ['Fela idzie do lasu.'],
        image: require('./page-01.jpg'),
      },
      {
        sentences: ['Tata zbiera grzyby.'],
        image: require('./page-02.jpg'),
      },
      {
        sentences: ['Kto śpi w lesie?'],
        image: require('./page-03.jpg'),
      },
      {
        sentences: ['Tu cicho śpi Olek.'],
        image: require('./page-04.jpg'),
      },
      {
        sentences: ['Olek też zbiera grzyby.'],
        image: require('./page-05.jpg'),
      },
      {
        sentences: ['Fela wraca do domu.'],
        image: require('./page-06.jpg'),
      },
    ],
  },
  words: [
    ['idzie', 'do', 'lasu'],
    ['lesie', 'zbiera', 'grzyby'],
    ['śpi', 'cicho', 'wraca'],
  ],
  sentences: [
    ['Olek idzie do lasu.', 'Mama idzie do domu.', 'Kto idzie do lasu?'],
    ['Bronka zbiera grzyby.', 'Kto jest w lesie?', 'Tu rosną grzyby.'],
    ['Mama cicho czyta książkę.', 'Tata wraca do domu.', 'Bronka śpi w domu.'],
  ],
};

export default las;
