import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import test from 'node:test'
import { audioSources } from '../src/audioSources.js'
import { categories, createQuizQuestion, createSequenceQuestion } from '../src/learningData.js'
import { writingSteps } from '../src/writingData.js'
import { calculateTraceScore } from '../src/writingScore.js'

test('the Uyir lesson includes Aaytham (Akku) as a special, non-vowel letter', () => {
  assert.deepEqual(categories.map((category) => category.letters.length), [13, 18])
  const aaytham = categories[0].letters.find((letter) => letter.id === 'aaytham')

  assert.equal(aaytham.glyph, 'ஃ')
  assert.equal(aaytham.quizEligible, false)
  assert.match(aaytham.title, /Akku/)
})

test('every letter has a local MP3 pronunciation source', () => {
  for (const category of categories) {
    for (const letter of category.letters) {
      const source = `audio/letters/${letter.id}.mp3`
      assert.equal(audioSources[letter.id], source)
      assert.ok(existsSync(resolve('public', source)), `missing pronunciation for ${letter.id}`)
    }
  }
})

test('every letter has bilingual writing steps', () => {
  for (const category of categories) {
    for (const letter of category.letters) {
      const steps = writingSteps[letter.id]
      assert.ok(steps, `missing writing steps for ${letter.id}`)
      assert.ok(steps.en.length >= 2)
      assert.equal(steps.ta.length, steps.en.length)
      assert.ok([...steps.en, ...steps.ta].every((step) => step.trim().length > 0))
    }
  }
})

test('quiz questions offer four distinct letters including the correct answer', () => {
  for (const category of categories.filter((item) => item.letters.length >= 4)) {
    const question = createQuizQuestion(category.letters, () => 0)
    const optionIds = question.options.map((letter) => letter.id)

    assert.equal(question.options.length, 4)
    assert.equal(new Set(optionIds).size, 4)
    assert.ok(optionIds.includes(question.answer.id))
    assert.ok(!optionIds.includes('aaytham'))
  }
})

test('quiz questions reject groups that cannot provide four choices', () => {
  assert.throws(
    () => createQuizQuestion(categories[0].letters.slice(0, 3)),
    { name: 'RangeError' },
  )
  assert.throws(
    () => createQuizQuestion([categories[0].letters.find((letter) => letter.id === 'aaytham')]),
    { name: 'RangeError' },
  )
})

test('sequence questions hide a middle letter and include it among four choices', () => {
  const letters = categories[0].letters.filter((letter) => letter.quizEligible !== false)
  const question = createSequenceQuestion(letters, () => 0)

  assert.equal(question.before.id, letters[0].id)
  assert.equal(question.answer.id, letters[1].id)
  assert.equal(question.after.id, letters[2].id)
  assert.equal(question.options.length, 4)
  assert.equal(new Set(question.options.map((letter) => letter.id)).size, 4)
  assert.ok(question.options.some((letter) => letter.id === question.answer.id))
})

test('trace scores reward matching the guide and reject empty drawings', () => {
  const guide = new Uint8ClampedArray([0, 0, 0, 255, 0, 0, 0, 255, 0, 0, 0, 0])
  const perfect = new Uint8ClampedArray([0, 0, 0, 255, 0, 0, 0, 255, 0, 0, 0, 0])
  const empty = new Uint8ClampedArray([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
  const outside = new Uint8ClampedArray([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 255])

  assert.equal(calculateTraceScore(perfect, guide), 100)
  assert.equal(calculateTraceScore(empty, guide), 0)
  assert.equal(calculateTraceScore(outside, guide), 0)
})
