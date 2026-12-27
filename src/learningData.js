export const categories = [
  {
    id: 'uyir',
    shortTitle: 'Uyir',
    title: 'Uyir Eluthukkal',
    tamilTitle: 'உயிரெழுத்துகள்',
    step: '01',
    description: 'The 12 vowels are independent sounds. Aaytham (ஃ), also called Akku, is shown here as a special extra letter.',
    tamilDescription: 'உயிரெழுத்துகள் 12. ஆய்த எழுத்து (ஃ) உயிரெழுத்து அல்ல; கற்றலுக்காக இங்கே சேர்க்கப்பட்டுள்ளது.',
    letters: [
      { id: 'a', glyph: 'அ', roman: 'a', title: 'Short a', tamilTitle: 'குறில் அ', tip: 'Like the first sound in “amma”.' },
      { id: 'aa', glyph: 'ஆ', roman: 'aa', title: 'Long aa', tamilTitle: 'நெடில் ஆ', tip: 'A longer open “aa”, as in “aadu”.' },
      { id: 'i', glyph: 'இ', roman: 'i', title: 'Short i', tamilTitle: 'குறில் இ', tip: 'A short “i”, as in “ilai”.' },
      { id: 'ii', glyph: 'ஈ', roman: 'ii', title: 'Long ii', tamilTitle: 'நெடில் ஈ', tip: 'Stretch the “ee” sound, as in “eeram”.' },
      { id: 'u', glyph: 'உ', roman: 'u', title: 'Short u', tamilTitle: 'குறில் உ', tip: 'A short “u”, as in “udal”.' },
      { id: 'uu', glyph: 'ஊ', roman: 'uu', title: 'Long uu', tamilTitle: 'நெடில் ஊ', tip: 'Stretch the “oo” sound, as in “oor”.' },
      { id: 'e', glyph: 'எ', roman: 'e', title: 'Short e', tamilTitle: 'குறில் எ', tip: 'A short “e”, as in “eṇ”.' },
      { id: 'ee', glyph: 'ஏ', roman: 'ē', title: 'Long ē', tamilTitle: 'நெடில் ஏ', tip: 'A longer “e”, as in “ēṇi”.' },
      { id: 'ai', glyph: 'ஐ', roman: 'ai', title: 'Ai', tamilTitle: 'ஐகாரம்', tip: 'Glide from “a” toward “i”, as in “aindhu”.' },
      { id: 'o', glyph: 'ஒ', roman: 'o', title: 'Short o', tamilTitle: 'குறில் ஒ', tip: 'A short “o”, as in “onru”.' },
      { id: 'oo', glyph: 'ஓ', roman: 'ō', title: 'Long ō', tamilTitle: 'நெடில் ஓ', tip: 'A longer “o”, as in “ōdu”.' },
      { id: 'au', glyph: 'ஔ', roman: 'au', title: 'Au', tamilTitle: 'ஔகாரம்', tip: 'Glide from “a” toward “u”, as in “auvai”.' },
      { id: 'aaytham', glyph: 'ஃ', roman: 'aaytham', title: 'Aaytham (Akku)', tamilTitle: 'ஆய்த எழுத்து', tip: 'A special letter, not a vowel; also known as Akku.', quizEligible: false },
    ],
  },
  {
    id: 'mei',
    shortTitle: 'Mei',
    title: 'Mei Eluthukkal',
    tamilTitle: 'மெய்யெழுத்துகள்',
    step: '02',
    description: 'Consonants carry a pulli (்) and combine with vowels to form syllables.',
    tamilDescription: 'மெய்யெழுத்துகள் புள்ளியுடன் எழுதப்பட்டு உயிரெழுத்துடன் சேர்ந்து ஒலிக்கும்.',
    letters: [
      { id: 'k', glyph: 'க்', roman: 'k', title: 'Ka', tamilTitle: 'க்', tip: 'A crisp “k” sound, with no vowel after it.' },
      { id: 'ng', glyph: 'ங்', roman: 'ṅ', title: 'Nga', tamilTitle: 'ங்', tip: 'The nasal “ng” sound, as in “sing”.' },
      { id: 'c', glyph: 'ச்', roman: 'c', title: 'Ca', tamilTitle: 'ச்', tip: 'A light “ch” sound, with no vowel after it.' },
      { id: 'ny', glyph: 'ஞ்', roman: 'ñ', title: 'Nya', tamilTitle: 'ஞ்', tip: 'A soft “ny” sound, like the middle of “canyon”.' },
      { id: 'tt', glyph: 'ட்', roman: 'ṭ', title: 'Ṭa', tamilTitle: 'ட்', tip: 'A tongue-curled “t” sound.' },
      { id: 'nn', glyph: 'ண்', roman: 'ṇ', title: 'Ṇa', tamilTitle: 'ண்', tip: 'A tongue-curled “n” sound.' },
      { id: 'th', glyph: 'த்', roman: 't', title: 'Ta', tamilTitle: 'த்', tip: 'A light “t” sound made near the teeth.' },
      { id: 'n', glyph: 'ந்', roman: 'n', title: 'Na', tamilTitle: 'ந்', tip: 'A light “n” sound made near the teeth.' },
      { id: 'p', glyph: 'ப்', roman: 'p', title: 'Pa', tamilTitle: 'ப்', tip: 'A crisp “p” sound, with no vowel after it.' },
      { id: 'm', glyph: 'ம்', roman: 'm', title: 'Ma', tamilTitle: 'ம்', tip: 'A gentle “m” sound, with no vowel after it.' },
      { id: 'y', glyph: 'ய்', roman: 'y', title: 'Ya', tamilTitle: 'ய்', tip: 'A light “y” sound, with no vowel after it.' },
      { id: 'r', glyph: 'ர்', roman: 'r', title: 'Ra', tamilTitle: 'ர்', tip: 'A quick, light “r” sound.' },
      { id: 'l', glyph: 'ல்', roman: 'l', title: 'La', tamilTitle: 'ல்', tip: 'A light “l” sound.' },
      { id: 'v', glyph: 'வ்', roman: 'v', title: 'Va', tamilTitle: 'வ்', tip: 'A soft sound between “v” and “w”.' },
      { id: 'zh', glyph: 'ழ்', roman: 'ḻ', title: 'Ḻa', tamilTitle: 'ழ்', tip: 'A distinctive curled “zh” sound; listen and practise slowly.' },
      { id: 'll', glyph: 'ள்', roman: 'ḷ', title: 'Ḷa', tamilTitle: 'ள்', tip: 'A tongue-curled “l” sound.' },
      { id: 'rr', glyph: 'ற்', roman: 'ṟ', title: 'Ṟa', tamilTitle: 'ற்', tip: 'A firm, trilled “r” sound.' },
      { id: 'nnn', glyph: 'ன்', roman: 'ṉ', title: 'Ṉa', tamilTitle: 'ன்', tip: 'A light “n” sound made near the front of the mouth.' },
    ],
  },
]

function shuffle(items, random) {
  const shuffled = [...items]

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1))
    ;[shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]]
  }

  return shuffled
}

function createOptions(answer, quizLetters, random) {
  const distractors = shuffle(
    quizLetters.filter((letter) => letter.id !== answer.id),
    random,
  ).slice(0, 3)

  return shuffle([answer, ...distractors], random)
}

function getQuizLetters(letters) {
  const quizLetters = letters.filter((letter) => letter.quizEligible !== false)
  if (quizLetters.length < 4) {
    throw new RangeError('A quiz needs at least four letters.')
  }

  return quizLetters
}

export function createQuizQuestion(letters, random = Math.random) {
  const quizLetters = getQuizLetters(letters)
  const answer = quizLetters[Math.floor(random() * quizLetters.length)]

  return {
    answer,
    options: createOptions(answer, quizLetters, random),
  }
}

export function createSequenceQuestion(letters, random = Math.random) {
  const quizLetters = getQuizLetters(letters)
  const answerIndex = Math.floor(random() * (quizLetters.length - 2)) + 1
  const answer = quizLetters[answerIndex]

  return {
    before: quizLetters[answerIndex - 1],
    answer,
    after: quizLetters[answerIndex + 1],
    options: createOptions(answer, quizLetters, random),
  }
}
