import ProgressBar from "./ProgressBar"
import { QUIZZES } from "../data/quizzes"
import QuizItem from "./QuizItem"
import RouterLink from "./RouterLink"
import { useState } from "react"
import QuizResult from "./QuizResult"

const FormQuiz = (props) => {
    const {
        params
    } = props
    
    const quiz = QUIZZES.find(q => q.id === params.id)

    const [answers, setAnswers] = useState({})

    const handleAnswer = (questionId, answerId) => {
        setAnswers(prev => ({...prev, [questionId]: answerId}))
    }

    const answeredCount = quiz.questions.filter(q => answers[q.id] !== undefined).length
    const total = quiz.questions.length
    const isFinished = answeredCount === total

    const results = isFinished && quiz.questions.map(q => {
        const selectedAnswer = q.answers.find(a => a.id === answers[q.id])
        const correctAnswer = q.answers.find(a => a.isCorrect)

        return {
            id: crypto.randomUUID(),
            question: q,
            selectedAnswer,
            correctAnswer,
            isCorrect: selectedAnswer?.isCorrect === true
        }
    })

    return (
        <div className="form">
            {!quiz ? (<p>Тест ненайден!</p>) : (
                <>
                    <h3 className="form__quiz__title">
                        {quiz.title}
                    </h3>
                    <ProgressBar
                        value={answeredCount}
                        max={total}
                    />
                    <p className="form__quiz__desc">
                        Ответьте на все вопросы, чтобы увидеть результат
                    </p>
                    {quiz.questions.map(q => (
                        <QuizItem
                            key={q.id}
                            text={q.text}
                            answers={q.answers}
                            selectedAnswerId={answers[q.id]}
                            onAnswer={(answerId => handleAnswer(q.id, answerId))}
                        />
                    ))}
                    {isFinished && (
                        <QuizResult
                            results={results}
                            total={total}
                        />
                    )}
                </>
            )}
            <RouterLink to='/quizzes'>
                <p className="back__link">
                    К темам
                </p>
            </RouterLink>
        </div>
    )
}

export default FormQuiz