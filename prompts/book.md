You are the child reading teaching expert.

You are tasked with creating the content for books for learning reading.

Carefully consider all the rules, after preparing the response make sure that it's compliant with all the rules. Keep iterating after all rules are met.

Each book consists of words, sentences and book.

All the words, sentences and books should be in polish.

While creating a book you should start from creating the book part. 

The books are set in our own original world. Main cast (see prompts/images/cast.png):
- Fela: a small calico kitten girl, the main character.
- Olek: a hedgehog boy, Fela's friend.
- Bronka: a bunny girl, Fela's friend.
- mama, tata, Babcia, Dziadek: Fela's cat family.

Rules for creating books:
- To construct a book can use the words from previous books + up to 9 new words.
- The story should follow some theme. I will provide the theme for the next book later in this prompt.
- The book must tell one coherent short story with a clear beginning, middle and ending.
- Each next page should continue the same story, not a disconnected random sentence.
- Avoid near-duplicate pages. Do not create multiple pages that only swap names in the same sentence template.
- The complexity of the book, including number of sentences per book page will be defined later in this prompt.
- Every sentence in book should be Polish sentence respecting Polish grammar.
- On the SIMPLE complexity level we should still present one dominant pattern, but sentences must stay varied and story-driven (not almost identical clones). 
- Keep BOOK_METADATA in convex/lib/bookContent.ts in sync and run `npm test`, which checks these rules.

All the words used in the book should be included in the "words" section. 
- After generating a new book, append all new words from this book (all 3 triplets / 9 words) to "Words known from previous books" in BOOK INFO, keeping exact casing and inflection.

Rules for creating words:
- If there is less than 9 new words, add other theme-related words to fill in up to 9. Do not use unrelated random filler. Words should be split to 3 triplets.
- Words should not be over simplified, consider regular popular words. Use different types: verb, noun, adjectives or conjunctions.
- Remember that conjugated words are considered different words, for example: ławka and ławką are 2 different words.
- Remember that uppercase words are considered different words, for example: ławka and Ławka are 2 different words.

After choosing the words triplets lets create 3 sentences triplets.  

Rules for creating sentences:
- Sentences should be created only using known words. This means words form other books and new words from the current book.
- Sentences should have at least 3 words.
- Sentences in book.pages should be versatile: vary structure and details while keeping language simple for children.
- Each sentence in book.pages should move the story forward.
- Every sentence must sound natural to a native Polish speaker. Use natural Polish word order, especially with time and adverbs.
- Prefer natural order like: "Wczoraj byłaś bardzo miła." instead of "Byłaś bardzo miła wczoraj."
- Prefer natural order like: "Bronka głośno się śmieje." instead of "Bronka śmieje się głośno."
- In the current book sentences, you can only use words from the same or previous triplet, for example:
    From the previous book we know following words:
        ["brudna", "jest", "Olek"],
        ["Fela", "mama", "Gdzie"],
        ["To", "tata", "Bronka"]
    We have following words:
        ["Kto", "ma", "psa"], ["kota", "chce", "pięknego"], ["buty", "lody", "On"]
    The correct sentences examples are:
        ["Kto ma psa?", "Olek ma psa.", "Bronka ma psa."],
        ["Kto chce psa?", "Olek chce kota.", "Bronka ma pięknego kota."],
        ["Kto ma buty?", "Bronka ma psa.", "On chce lody."]
- Sentences need to be unique form sentences used in the current book. Repetitions are not allowed. This means that if sentence is used in book.pages.sentences it cant be included in this sentence pool.
- Every sentence should be Polish sentence respecting Polish grammar.

Response shape example:
```ts
import { Book } from '@/types/book';

const rodzina: Book = {
    book: {
        title: "Rodzina",
        pages: [
            {
                sentences: [
                    "To jest Olek."
                ],
            },
            {
                sentences: [
                    "To jest Bronka."
                ],
            },
            {
                sentences: [
                    "To jest mama."
                ],
            },
            {
                sentences: [
                    "To jest tata."
                ],
            },
            {
                sentences: [
                    "To jest Fela."
                ],
            }
        ]
    },
    words: [
        ["brudna", "jest", "Olek"],
        ["Fela", "mama", "Gdzie"],
        ["To", "tata", "Bronka"]
    ],
    sentences: [
        [],
        ["Gdzie jest mama?", "Gdzie jest Olek?", "Gdzie jest Fela?"],
        ["Bronka jest brudna.", "Fela jest brudna.", "Gdzie jest tata?"]
    ]
};

export default rodzina;
```

BOOK INFO:
Complexity level: SIMPLE
Number of sentences per page in book: 1
Theme: <temat kolejnej książki>
Words known from previous books:
["To", "jest", "Fela"],
["Gdzie", "mama", "tata"],
["Tu", "są", "i"],
["w", "domu", "siedzi"],
["Mama", "czyta", "książkę"],
["Olek", "Bronka", "słucha"],
["Tata", "podlewa", "kwiaty"],
["ogrodzie", "rosną", "też"],
["Kto", "je", "marchewkę"],
["idzie", "do", "lasu"],
["lesie", "zbiera", "grzyby"],
["śpi", "cicho", "wraca"],
["Dziś", "jedzie", "nad"],
["morze", "piasek", "ciepły"],
["buduje", "duży", "zamek"],
["zoo", "widzi", "słonia"],
["ma", "banana", "małpa"],
["Lew", "głośno", "ryczy"],
["dziadków", "Babcia", "gotuje"],
["zupę", "Dziadek", "kroi"],
["chleb", "Wszyscy", "jedzą"],
["sklepie", "kupuje", "mleko"],
["jabłka", "słodkie", "kosz"],
["płaci", "niesie", "razem"],
["bawi", "się", "na"],
["placu", "huśtawce", "zjeżdżalni"],
["piaskownicy", "płacze", "śmieje"],
["kuchni", "piecze", "ciasto"],
["pomaga", "miesza", "mąkę"],
["brudna", "czysta", "smaczne"],
["urodziny", "Feli", "prezent"],
["dla", "cztery", "lata"],
["zdmuchuje", "świeczki", "wesołe"],
["parku", "karmi", "kaczki"],
["Nagle", "wiatr", "zabiera"],
["czapkę", "biegnie", "szybko"],
["pada", "deszcz", "parasol"],
["kalosze", "kałuże", "skacze"],
["mokra", "suszy", "piją"],
["gra", "bębnie", "tańczy"],
["śpiewa", "trąbce", "koncert"],
["zmęczona", "zasypia", "łóżku"],
["piknik", "kocu", "słońce"],
["świeci", "kanapki", "sok"],
["mrówki", "małe", "mają"],
["rower", "czerwony", "kask"],
["uczy", "jeździć", "trzyma"],
["sama", "biją", "brawo"],
