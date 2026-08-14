import { useState } from "react"

const questions = [
  {
    question: "Pakistan became independent on which date?",
    options: [
      "23 March 1940",
      "14 August 1947",
      "15 August 1947",
      "11 September 1948"
    ],
    answer: 1
  },

  {
    question: "Who is known as the Founder of Pakistan?",
    options: [
      "Allama Iqbal",
      "Liaquat Ali Khan",
      "Muhammad Ali Jinnah",
      "Sir Syed Ahmad Khan"
    ],
    answer: 2
  },

  {
    question: "Where was the Lahore Resolution passed?",
    options: [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Peshawar"
    ],
    answer: 1
  },

  {
    question: "Who presented the Allahabad Address in 1930?",
    options: [
      "Muhammad Ali Jinnah",
      "Allama Muhammad Iqbal",
      "Liaquat Ali Khan",
      "Sir Syed Ahmad Khan"
    ],
    answer: 1
  },

  {
    question: "What was the first capital of Pakistan?",
    options: [
      "Lahore",
      "Islamabad",
      "Karachi",
      "Rawalpindi"
    ],
    answer: 2
  },

  {
    question: "Who was Pakistan's first Governor-General?",
    options: [
      "Liaquat Ali Khan",
      "Muhammad Ali Jinnah",
      "Iskander Mirza",
      "Ayub Khan"
    ],
    answer: 1
  },

  {
    question: "Who was the first Prime Minister of Pakistan?",
    options: [
      "Liaquat Ali Khan",
      "Muhammad Ali Jinnah",
      "Ayub Khan",
      "Zulfikar Ali Bhutto"
    ],
    answer: 0
  },

  {
    question: "Which city is known as the City of Gardens?",
    options: [
      "Peshawar",
      "Lahore",
      "Quetta",
      "Karachi"
    ],
    answer: 1
  },

  {
    question: "Which mountain is the second-highest peak in the world?",
    options: [
      "Nanga Parbat",
      "Rakaposhi",
      "K2",
      "Tirich Mir"
    ],
    answer: 2
  },

  {
    question: "What is the national language of Pakistan?",
    options: [
      "Punjabi",
      "Pashto",
      "English",
      "Urdu"
    ],
    answer: 3
  }
]


function Quiz() {

  const [currentQuestion, setCurrentQuestion] =
    useState(0)

  const [selectedAnswer, setSelectedAnswer] =
    useState(null)

  const [score, setScore] =
    useState(0)

  const [showResult, setShowResult] =
    useState(false)


  const question =
    questions[currentQuestion]


  const handleAnswer = (index) => {

    if (selectedAnswer !== null) {
      return
    }

    setSelectedAnswer(index)

    if (index === question.answer) {
      setScore(
        (previousScore) =>
          previousScore + 1
      )
    }
  }


  const nextQuestion = () => {

    if (
      currentQuestion ===
      questions.length - 1
    ) {

      setShowResult(true)

      return
    }


    setCurrentQuestion(
      (previousQuestion) =>
        previousQuestion + 1
    )

    setSelectedAnswer(null)
  }


  const restartQuiz = () => {

    setCurrentQuestion(0)

    setSelectedAnswer(null)

    setScore(0)

    setShowResult(false)
  }


  const progress =
    ((currentQuestion + 1) /
      questions.length) *
    100


  return (

    <section
      className="quiz-section"
      id="quiz"
    >

      {/* HEADING */}

      <div className="section-heading">

        <p className="eyebrow">
          TEST YOUR KNOWLEDGE
        </p>

        <h2>
          How Well Do You Know Pakistan? 🇵🇰
        </h2>

        <p>
          Take the Independence Day quiz
          and see how much you know about
          Pakistan's history.
        </p>

      </div>


      {!showResult ? (

        <div className="quiz-card">

          {/* TOP */}

          <div className="quiz-top">

            <span>
              Question {currentQuestion + 1}
              {" "}
              of {questions.length}
            </span>

            <strong>
              Score: {score}
            </strong>

          </div>


          {/* PROGRESS */}

          <div className="quiz-progress">

            <div
              style={{
                width: `${progress}%`
              }}
            />

          </div>


          {/* QUESTION */}

          <div className="quiz-question">

            <span className="quiz-number">
              {String(
                currentQuestion + 1
              ).padStart(2, "0")}
            </span>

            <h3>
              {question.question}
            </h3>

          </div>


          {/* OPTIONS */}

          <div className="quiz-options">

            {question.options.map(
              (option, index) => {

                let optionClass =
                  "quiz-option"

                if (
                  selectedAnswer !== null
                ) {

                  if (
                    index ===
                    question.answer
                  ) {

                    optionClass +=
                      " correct"

                  }
                  else if (
                    index ===
                    selectedAnswer
                  ) {

                    optionClass +=
                      " wrong"

                  }

                }


                return (

                  <button
                    key={option}
                    className={
                      optionClass
                    }
                    onClick={() =>
                      handleAnswer(index)
                    }
                  >

                    <span className="option-letter">
                      {String.fromCharCode(
                        65 + index
                      )}
                    </span>

                    <span>
                      {option}
                    </span>

                    {selectedAnswer !==
                      null &&
                      index ===
                        question.answer && (
                        <span>
                          ✓
                        </span>
                      )}

                    {selectedAnswer !==
                      null &&
                      index ===
                        selectedAnswer &&
                      index !==
                        question.answer && (
                        <span>
                          ✕
                        </span>
                      )}

                  </button>

                )
              }
            )}

          </div>


          {/* FEEDBACK */}

          {selectedAnswer !== null && (

            <div
              className={
                selectedAnswer ===
                question.answer
                  ? "quiz-feedback correct-feedback"
                  : "quiz-feedback wrong-feedback"
              }
            >

              {selectedAnswer ===
              question.answer
                ? "🎉 Correct! Great job!"
                : "❌ Not quite! The correct answer is highlighted above."}

            </div>

          )}


          {/* NEXT */}

          <button
            className="quiz-next"
            disabled={
              selectedAnswer === null
            }
            onClick={nextQuestion}
          >

            {currentQuestion ===
            questions.length - 1
              ? "See My Result →"
              : "Next Question →"}

          </button>

        </div>

      ) : (

        /* RESULT */

        <div className="quiz-result">

          <div className="result-icon">
            {score >= 8
              ? "🏆"
              : score >= 5
                ? "🇵🇰"
                : "📚"}
          </div>


          <p className="eyebrow">
            QUIZ COMPLETE
          </p>


          <h3>
            {score >= 8
              ? "Outstanding!"
              : score >= 5
                ? "Well Done!"
                : "Keep Learning!"}
          </h3>


          <div className="final-score">

            <strong>
              {score}
            </strong>

            <span>
              / {questions.length}
            </span>

          </div>


          <p>
            You answered{" "}
            <strong>
              {score}
            </strong>{" "}
            out of{" "}
            <strong>
              {questions.length}
            </strong>{" "}
            questions correctly.
          </p>


          <button
            className="quiz-restart"
            onClick={restartQuiz}
          >
            🔄 Try Again
          </button>

        </div>

      )}

    </section>
  )
}


export default Quiz