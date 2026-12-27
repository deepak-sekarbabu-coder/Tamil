import { useRef, useState } from 'react'
import { audioSources } from './audioSources.js'
import { categories, createQuizQuestion } from './learningData.js'
import { writingSteps } from './writingData.js'
import './App.css'

const completedStorageKey = 'tamil-completed-lessons'

function readCompletedLessons() {
  const saved = localStorage.getItem(completedStorageKey) ?? ''
  return saved.split(',').filter((id) => categories.some((category) => category.id === id))
}

function makeQuiz(letters) {
  return {
    questions: Array.from({ length: 5 }, () => createQuizQuestion(letters)),
    questionIndex: 0,
    correct: 0,
    selectedId: null,
    finished: false,
  }
}

function audioDiagnostics(audio) {
  const errorCode = audio.error?.code ?? 'none'
  const oggSupport = audio.canPlayType('audio/ogg; codecs="vorbis"') || 'no'
  return `MediaError ${errorCode}; readyState ${audio.readyState}; networkState ${audio.networkState}; Ogg/Vorbis ${oggSupport}`
}

function TraceCanvas({ glyph }) {
  const canvasRef = useRef(null)
  const drawing = useRef(false)
  const [penColor, setPenColor] = useState('#355b4b')
  const penColors = [
    { name: 'Red', value: '#b84b4b' },
    { name: 'Green', value: '#355b4b' },
    { name: 'Light pink', value: '#efb4c3' },
    { name: 'Pink', value: '#d98ba4' },
    { name: 'Dark pink', value: '#c96f91' },
  ]

  function point(event) {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    }
  }

  function start(event) {
    const ctx = canvasRef.current.getContext('2d')
    const { x, y } = point(event)
    event.currentTarget.setPointerCapture(event.pointerId)
    drawing.current = true
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 9
    ctx.strokeStyle = penColor
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  function move(event) {
    if (!drawing.current) return
    const ctx = canvasRef.current.getContext('2d')
    const { x, y } = point(event)
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  function stop() {
    drawing.current = false
  }

  function clear() {
    const canvas = canvasRef.current
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
  }

  return (
    <div className="trace-wrap">
      <div className="trace-board">
        <span className="trace-guide" lang="ta" aria-hidden="true">{glyph}</span>
        <canvas
          ref={canvasRef}
          className="trace-canvas"
          width="280"
          height="280"
          aria-label={`Trace ${glyph}`}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={stop}
          onPointerCancel={stop}
        />
      </div>
      <div className="trace-actions">
        <div className="pen-colors" aria-label="Writing color">
          {penColors.map((color) => (
            <button
              key={color.value}
              className={penColor === color.value ? 'pen-color selected' : 'pen-color'}
              style={{ '--pen-color': color.value }}
              type="button"
              title={color.name}
              aria-label={`${color.name} writing color`}
              aria-pressed={penColor === color.value}
              onClick={() => setPenColor(color.value)}
            />
          ))}
        </div>
        <button className="clear-button" onClick={clear}>Clear · அழி</button>
      </div>
    </div>
  )
}

function App() {
  const [activeCategoryId, setActiveCategoryId] = useState('uyir')
  const [activeLetterId, setActiveLetterId] = useState('a')
  const [view, setView] = useState('learn')
  const [completedLessons, setCompletedLessons] = useState(readCompletedLessons)
  const [audioError, setAudioError] = useState('')
  const audioRef = useRef(null)
  const [bestScore, setBestScore] = useState(() =>
    Number(localStorage.getItem('tamil-best-score-uyir') ?? 0),
  )
  const [quiz, setQuiz] = useState(() => makeQuiz(categories[0].letters))

  const category = categories.find((item) => item.id === activeCategoryId)
  const activeLetter = category.letters.find((letter) => letter.id === activeLetterId)
  const question = quiz?.questions[quiz.questionIndex]
  const learnedCount = completedLessons.length

  function playLetter(letter) {
    setActiveLetterId(letter.id)
    setAudioError('Loading audio…')

    const audio = audioRef.current
    audio.pause()
    audio.src = audioSources[letter.id]
    audio.currentTime = 0
    audio.play().catch((error) => {
      if (error.name !== 'AbortError') {
        setAudioError(`Playback rejected (${error.name}): ${error.message || 'no details'}`)
      }
    })
  }

  function selectCategory(id) {
    const nextCategory = categories.find((item) => item.id === id)
    setActiveCategoryId(id)
    setActiveLetterId(nextCategory.letters[0].id)
    setBestScore(Number(localStorage.getItem(`tamil-best-score-${id}`) ?? 0))
    setQuiz(makeQuiz(nextCategory.letters))
  }

  function markLessonComplete() {
    if (completedLessons.includes(category.id)) return
    const nextCompletedLessons = [...completedLessons, category.id]
    localStorage.setItem(completedStorageKey, nextCompletedLessons.join(','))
    setCompletedLessons(nextCompletedLessons)
  }

  function answerQuestion(letter) {
    if (quiz.selectedId !== null) return

    const isCorrect = letter.id === question.answer.id
    const nextCorrect = quiz.correct + Number(isCorrect)
    setQuiz({ ...quiz, selectedId: letter.id, correct: nextCorrect })
  }

  function goToNextQuestion() {
    if (quiz.questionIndex === quiz.questions.length - 1) {
      const scoreKey = `tamil-best-score-${category.id}`
      const nextBestScore = Math.max(
        Number(localStorage.getItem(scoreKey) ?? 0),
        quiz.correct,
      )
      localStorage.setItem(scoreKey, String(nextBestScore))
      setBestScore(nextBestScore)
      setQuiz({ ...quiz, finished: true })
      return
    }

    setQuiz({
      ...quiz,
      questionIndex: quiz.questionIndex + 1,
      selectedId: null,
    })
  }

  function restartQuiz() {
    setQuiz(makeQuiz(category.letters))
  }

  return (
    <div className="app-shell">
      <audio
        ref={audioRef}
        preload="none"
        onPlaying={(event) => setAudioError(`Safari reports playback started. ${audioDiagnostics(event.currentTarget)}`)}
        onError={(event) => setAudioError(`Audio load failed. ${audioDiagnostics(event.currentTarget)}`)}
      />
      <header className="site-header">
        <a className="brand" href="#top" onClick={() => setView('learn')}>
          <span className="brand-mark" lang="ta">அ</span>
          <span>
            <strong>தமிழ் / Tamil</strong>
            <small>Learn at your own pace</small>
          </span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <button
            className={view === 'learn' ? 'nav-link active' : 'nav-link'}
            onClick={() => setView('learn')}
          >
            Learn <span lang="ta">கற்க</span>
          </button>
          <button
            className={view === 'write' ? 'nav-link active' : 'nav-link'}
            onClick={() => setView('write')}
          >
            Write <span lang="ta">எழுது</span>
          </button>
          <button
            className={view === 'practice' ? 'nav-link active' : 'nav-link'}
            onClick={() => setView('practice')}
          >
            Practice <span lang="ta">பயிற்சி</span>
          </button>
        </nav>
        <div className="offline-label">
          <span className="status-dot" />
          Offline after first visit
        </div>
      </header>

      <main id="top">
        <section className="welcome-section">
          <div className="welcome-copy">
            <p className="eyebrow">YOUR FIRST STEPS · உங்கள் முதல் படிகள்</p>
            <h1>
              A new script,
              <br />
              <span>a whole new world.</span>
            </h1>
            <p className="welcome-description">
              Meet the beautiful building blocks of Tamil. Start with the
              independent vowels, then discover the consonants and special Aaytham.
            </p>
            <p className="welcome-tamil" lang="ta">
              தமிழ் எழுத்துகளை இனிதே கற்போம்
            </p>
            <button
              className="primary-button"
              onClick={() => {
                setView('learn')
                document.getElementById('lesson')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Explore the letters <span aria-hidden="true">↓</span>
            </button>
          </div>
          <aside className="progress-card" aria-label="Your learning progress">
            <div className="progress-card-top">
              <span className="progress-icon" aria-hidden="true">✳</span>
              <span className="progress-caption">YOUR LEARNING PATH · கற்றல் பயணம்</span>
            </div>
            <p className="progress-number">{learnedCount}<span> / {categories.length}</span></p>
            <p className="progress-label">letter groups completed · எழுத்துக் குழுக்கள் நிறைவு</p>
            <div
              className="progress-track"
              role="progressbar"
              aria-label="Letter groups completed"
              aria-valuenow={learnedCount}
              aria-valuemin="0"
              aria-valuemax={categories.length}
            >
              <span style={{ width: `${(learnedCount / categories.length) * 100}%` }} />
            </div>
            <div className="progress-groups">
              {categories.map((item) => (
                <span key={item.id} className={completedLessons.includes(item.id) ? 'group-done' : ''}>
                  <span aria-hidden="true">{completedLessons.includes(item.id) ? '✓' : '○'}</span>
                  {item.shortTitle}
                </span>
              ))}
            </div>
            <p className="progress-note">Your progress stays on this device · முன்னேற்றம் இந்தச் சாதனத்தில் சேமிக்கப்படும்</p>
          </aside>
          <span className="decorative-letter" lang="ta" aria-hidden="true">அ</span>
        </section>

        <section className="lesson-section" id="lesson">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE LETTERS · எழுத்துகள்</p>
              <h2>
                {view === 'learn'
                  ? 'Start with the sounds · ஒலிகளுடன் தொடங்குவோம்'
                  : view === 'write'
                    ? 'Trace and write · எழுதிப் பழகுவோம்'
                    : 'A little practice · சிறு பயிற்சி'}
              </h2>
              <p>
                {view === 'learn'
                  ? 'Choose a group, then tap any letter to explore it. · ஒரு குழுவைத் தேர்ந்தெடுத்து எழுத்துகளைப் பாருங்கள்.'
                  : view === 'write'
                    ? 'Pick a letter, trace it, and follow the steps. · எழுத்தைத் தேர்ந்தெடுத்து, தடவி எழுதி, படிகளைப் பின்பற்றுங்கள்.'
                    : 'Pick a letter group and see what you remember. · எழுத்துக் குழுவைத் தேர்ந்தெடுத்து பயிற்சி செய்யுங்கள்.'}
              </p>
            </div>
            <div className="mode-switch" role="group" aria-label="Learning activity">
              <button className={view === 'learn' ? 'mode-button selected' : 'mode-button'} onClick={() => setView('learn')}>
                Learn · கற்க
              </button>
              <button className={view === 'write' ? 'mode-button selected' : 'mode-button'} onClick={() => setView('write')}>
                Write · எழுது
              </button>
              <button className={view === 'practice' ? 'mode-button selected' : 'mode-button'} onClick={() => setView('practice')}>
                Quiz · வினாடி வினா <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>

          <div className="category-tabs" role="tablist" aria-label="Tamil letter groups">
            {categories.map((item) => (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                role="tab"
                aria-selected={activeCategoryId === item.id}
                aria-controls={`panel-${item.id}`}
                className={activeCategoryId === item.id ? 'category-tab selected' : 'category-tab'}
                onClick={() => selectCategory(item.id)}
              >
                <span className="tab-symbol" lang="ta">{item.letters[0].glyph}</span>
                <span className="tab-copy">
                  <strong>{item.title}</strong>
                  <small lang="ta">{item.tamilTitle}</small>
                </span>
                <span className="tab-count">{item.letters.length}</span>
              </button>
            ))}
          </div>

          {view !== 'practice' ? (
            <div
              className={view === 'write' ? 'learning-panel write-panel' : 'learning-panel'}
              id={`panel-${category.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${category.id}`}
            >
              <div className="letter-browser">
                <div className="lesson-intro">
                  <span className="lesson-step">LESSON {category.step} · பாடம்</span>
                  <h3>{category.title} <span lang="ta">{category.tamilTitle}</span></h3>
                  <p>{category.description}</p>
                  <p className="lesson-tamil" lang="ta">{category.tamilDescription}</p>
                </div>
                <div className={`letter-grid ${category.id}`} aria-label={`${category.title} letters`}>
                  {category.letters.map((letter, index) => (
                    <button
                      className={activeLetter.id === letter.id ? 'letter-tile selected' : 'letter-tile'}
                      key={letter.id}
                      onClick={() => playLetter(letter)}
                      aria-label={`${letter.glyph}, ${letter.roman}, play pronunciation`}
                      aria-pressed={activeLetter.id === letter.id}
                    >
                      <span className="tile-index">{String(index + 1).padStart(2, '0')}</span>
                      <span className="tile-glyph" lang="ta">{letter.glyph}</span>
                      <span className="tile-sound">{letter.roman}</span>
                    </button>
                  ))}
                </div>
                <p className="audio-hint" aria-live="polite">
                  {audioError || 'Click a letter to hear it; the clip is cached after playback. · எழுத்தின் ஒலியைக் கேட்கத் தேர்ந்தெடுக்கவும்; ஒலி கேட்ட பிறகு சேமிக்கப்படும்.'}
                </p>
              </div>

              {view === 'write' ? (
                <aside className="letter-detail write-detail" aria-live="polite">
                  <div className="detail-topline">
                    <span>WRITE IT · எழுதிப் பழகு</span>
                    <span className="detail-index">
                      {String(category.letters.findIndex((item) => item.id === activeLetter.id) + 1).padStart(2, '0')}
                      <span> / {String(category.letters.length).padStart(2, '0')}</span>
                    </span>
                  </div>
                  <p className="write-letter-name">
                    <strong lang="ta">{activeLetter.glyph}</strong> {activeLetter.title} · {activeLetter.roman}
                  </p>
                  <TraceCanvas key={activeLetter.id} glyph={activeLetter.glyph} />
                  <ol className="write-steps">
                    {writingSteps[activeLetter.id].en.map((step, index) => (
                      <li key={step}>
                        <span>{step}</span>
                        <span className="step-tamil" lang="ta">{writingSteps[activeLetter.id].ta[index]}</span>
                      </li>
                    ))}
                  </ol>
                </aside>
              ) : (
                <aside className="letter-detail" aria-live="polite">
                  <div className="detail-topline">
                    <span>LETTER SPOTLIGHT · எழுத்து</span>
                    <span className="detail-index">
                      {String(category.letters.findIndex((item) => item.id === activeLetter.id) + 1).padStart(2, '0')}
                      <span> / {String(category.letters.length).padStart(2, '0')}</span>
                    </span>
                  </div>
                  <div className="detail-glyph" lang="ta">{activeLetter.glyph}</div>
                  <p className="detail-pronunciation">{activeLetter.roman}</p>
                  <h4>{activeLetter.title}</h4>
                  <p className="detail-tamil" lang="ta">{activeLetter.tamilTitle}</p>
                  <div className="sound-tip">
                    <span className="tip-icon" aria-hidden="true">↗</span>
                    <div>
                      <strong>Try this sound · ஒலித்துப் பாருங்கள்</strong>
                      <p>{activeLetter.tip}</p>
                    </div>
                  </div>
                  <button
                    className={completedLessons.includes(category.id) ? 'complete-button completed' : 'complete-button'}
                    onClick={markLessonComplete}
                    disabled={completedLessons.includes(category.id)}
                  >
                    {completedLessons.includes(category.id)
                      ? 'Lesson completed · பாடம் நிறைவு ✓'
                      : 'Mark lesson complete · பாடத்தை நிறைவு செய்க'}
                  </button>
                </aside>
              )}
            </div>
          ) : (
            <div className="quiz-panel">
              {!quiz.finished ? (
                <>
                  <div className="quiz-main">
                    <div className="quiz-progress-row">
                      <span>QUESTION {String(quiz.questionIndex + 1).padStart(2, '0')} · கேள்வி <span className="muted">/ 05</span></span>
                      <span>{quiz.correct} correct · சரி</span>
                    </div>
                    <div className="quiz-track">
                      <span style={{ width: `${((quiz.questionIndex + 1) / quiz.questions.length) * 100}%` }} />
                    </div>
                    <p className="quiz-prompt">
                      Which letter makes this sound? · எந்த எழுத்து இந்த ஒலியைக் குறிக்கிறது?
                    </p>
                    <p className="quiz-sound">{question.answer.roman}</p>
                    <p className="quiz-sound-tamil" lang="ta">{question.answer.tamilTitle}</p>
                    <div className="quiz-options">
                      {question.options.map((letter) => (
                        <button
                          key={letter.id}
                          className={[
                            'quiz-option',
                            quiz.selectedId === letter.id && letter.id === question.answer.id ? 'correct' : '',
                            quiz.selectedId === letter.id && letter.id !== question.answer.id ? 'incorrect' : '',
                            quiz.selectedId !== null && letter.id === question.answer.id ? 'reveal-correct' : '',
                          ].filter(Boolean).join(' ')}
                          onClick={() => answerQuestion(letter)}
                          disabled={quiz.selectedId !== null}
                          lang="ta"
                        >
                          {letter.glyph}
                        </button>
                      ))}
                    </div>
                    {quiz.selectedId !== null && (
                      <div className={quiz.selectedId === question.answer.id ? 'answer-feedback right' : 'answer-feedback'}>
                        <span aria-hidden="true">{quiz.selectedId === question.answer.id ? '✓' : '↗'}</span>
                        {quiz.selectedId === question.answer.id
                          ? 'Lovely! That’s the one. · மிக நன்று! இதுதான்.'
                          : `The answer is ${question.answer.glyph} (${question.answer.roman}). · சரியான விடை`}
                      </div>
                    )}
                    {quiz.selectedId !== null && (
                      <button className="primary-button next-question" onClick={goToNextQuestion}>
                        {quiz.questionIndex === quiz.questions.length - 1
                          ? 'See your result · முடிவைப் பார்க்க'
                          : 'Next question · அடுத்த கேள்வி'}
                        <span aria-hidden="true">→</span>
                      </button>
                    )}
                  </div>
                  <aside className="quiz-side-card">
                    <span className="quiz-side-icon" aria-hidden="true">✳</span>
                    <p className="eyebrow">A KIND REMINDER</p>
                    <h3>There’s no rush.</h3>
                    <p>Listen to the sound in your mind, then choose the letter that matches. You can try again anytime.</p>
                    <div className="best-score">
                      <span>PERSONAL BEST · சிறந்த மதிப்பெண்</span>
                      <strong>{bestScore}<small> / 5</small></strong>
                    </div>
                  </aside>
                </>
              ) : (
                <div className="quiz-result">
                  <span className="result-mark" aria-hidden="true">{quiz.correct === 5 ? '✳' : '✓'}</span>
                  <p className="eyebrow">PRACTICE COMPLETE · பயிற்சி நிறைவு</p>
                  <h3>{quiz.correct} <span>/ 5</span></h3>
                  <p>
                    You got {quiz.correct} out of 5. Every try helps these sounds feel more familiar.
                    <br />
                    5 கேள்விகளில் {quiz.correct} சரி. ஒவ்வொரு முயற்சியும் ஒலிகளை நினைவில் கொள்ள உதவும்.
                  </p>
                  <button className="primary-button" onClick={restartQuiz}>
                    Try another round · மீண்டும் முயற்சி <span aria-hidden="true">↻</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </section>

        <footer className="site-footer">
          <span lang="ta">அகரம்</span>
          <p>Made for curious minds, wherever you are.</p>
          <p lang="ta">தமிழ் வாழ்க</p>
          <a className="audio-credits" href={`${import.meta.env.BASE_URL}audio/ATTRIBUTION.md`} target="_blank" rel="noreferrer">
            Audio credits
          </a>
        </footer>
      </main>
    </div>
  )
}

export default App
