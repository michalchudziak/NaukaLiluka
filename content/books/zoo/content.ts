import type { Book } from '@/types/book';

const zoo: Book = {
  book: {
    title: 'Fela w zoo',
    pages: [
      {
        sentences: ['Dziś Fela idzie do zoo.'],
        image: require('./page-01.jpg'),
      },
      {
        sentences: ['Tata widzi słonia.'],
        image: require('./page-02.jpg'),
      },
      {
        sentences: ['Olek ma banana.'],
        image: require('./page-03.jpg'),
      },
      {
        sentences: ['Kto je banana?'],
        image: require('./page-04.jpg'),
      },
      {
        sentences: ['Tu siedzi małpa.'],
        image: require('./page-05.jpg'),
      },
      {
        sentences: ['Lew głośno ryczy.'],
        image: require('./page-06.jpg'),
      },
      {
        sentences: ['Fela też głośno ryczy.'],
        image: require('./page-07.jpg'),
      },
      {
        sentences: ['Lew cicho siedzi i słucha.'],
        image: require('./page-08.jpg'),
      },
    ],
  },
  words: [
    ['zoo', 'widzi', 'słonia'],
    ['ma', 'banana', 'małpa'],
    ['Lew', 'głośno', 'ryczy'],
  ],
  sentences: [
    ['Bronka widzi słonia.', 'Kto idzie do zoo?', 'Mama jest w zoo.'],
    ['Bronka ma banana.', 'Gdzie jest małpa?', 'Tata ma książkę.'],
    ['Lew jest w zoo.', 'Olek głośno czyta książkę.', 'Kto głośno ryczy?'],
  ],
};

export default zoo;
