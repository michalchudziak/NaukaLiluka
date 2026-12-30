import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { BOOK_METADATA } from '../convex/lib/bookContent.ts';

// content/books uses Metro `require()` for images, so the files are read as
// text here and evaluated with a stub that returns the image path. This only
// works while each content.ts holds a single `const x: Book = { ... };` literal.
const booksDir = new URL('../content/books/', import.meta.url);
const indexSource = readFileSync(new URL('index.ts', booksDir), 'utf8');

const folderByName = new Map(
  [...indexSource.matchAll(/import (\w+) from '\.\/([\w-]+)\/content'/g)].map((m) => [m[1], m[2]])
);
const order = indexSource
  .slice(indexSource.indexOf('= ['))
  .match(/\w+/g)
  .filter((name) => folderByName.has(name));

const books = order.map((name) => {
  const folder = folderByName.get(name);
  const source = readFileSync(new URL(`${folder}/content.ts`, booksDir), 'utf8');
  const literal = source.slice(source.indexOf('= {') + 2, source.lastIndexOf('};') + 1);
  const book = new Function('require', `return (${literal})`)((path) => path);
  return { folder, ...book };
});

const wordsOf = (sentence) => sentence.match(/\p{L}+/gu) ?? [];

test('server book metadata matches the client books', () => {
  assert.deepEqual(
    BOOK_METADATA,
    books.map((item) => ({
      title: item.book.title,
      tripleCount: item.words.length,
      sentenceFlags: item.sentences.map((triple) => triple.length > 0),
    }))
  );
});

test('every book page has an existing image', () => {
  for (const { folder, book } of books) {
    for (const page of book.pages) {
      assert.ok(
        existsSync(new URL(`${folder}/${page.image}`, booksDir)),
        `${folder} ${page.image}`
      );
    }
  }
});

test('books follow the rules from prompts/book.md', () => {
  const known = new Set();

  for (const { folder, book, words, sentences } of books) {
    const newWords = words.flat();
    assert.equal(newWords.length, 9, `${folder}: 9 new words`);
    for (const word of newWords) {
      assert.ok(!known.has(word), `${folder}: "${word}" is already known`);
    }

    const pageSentences = book.pages.flatMap((page) => page.sentences);
    const bookWords = new Set([...known, ...newWords]);
    const usedSentences = new Set();

    const check = (sentence, allowed) => {
      assert.ok(!usedSentences.has(sentence), `${folder}: repeated "${sentence}"`);
      usedSentences.add(sentence);
      assert.ok(wordsOf(sentence).length >= 3, `${folder}: too short "${sentence}"`);
      for (const word of wordsOf(sentence)) {
        assert.ok(allowed.has(word), `${folder}: "${word}" is unknown in "${sentence}"`);
      }
    };

    for (const sentence of pageSentences) check(sentence, bookWords);

    words.forEach((triple, index) => {
      for (const word of triple) known.add(word);
      for (const sentence of sentences[index]) check(sentence, known);
    });
  }
});
