import ProgressBar from "./ProgressBar"
import { QUIZZES } from "../data/quizzes"
import QuizItem from "./QuizItem"
import RouterLink from "./RouterLink"
import { useCallback, useEffect, useState } from "react"
import QuizResult from "./QuizResult"
import useQuizResults from "../hooks/useQuizResults"

const FormQuiz = (props) => {
    const {
        params
    } = props

    const {
        saveQuizResult
    } = useQuizResults()
    
    const quiz = QUIZZES.find(q => q.id === params.id)

    const [answers, setAnswers] = useState({})
    const questions = quiz?.questions ?? []

    const answeredCount = questions.filter(q => answers[q.id] !== undefined).length
    const total = questions.length
    const isFinished = total > 0 && answeredCount === total

    const results = isFinished ? questions.map(q => {
        const selectedAnswer = q.answers.find(a => a.id === answers[q.id])
        const correctAnswer = q.answers.find(a => a.isCorrect)

        return {
            id: q.id,
            question: q,
            selectedAnswer,
            correctAnswer,
            isCorrect: selectedAnswer?.isCorrect === true
        }
    }) : []

    const correctCount = results.filter(r => r.isCorrect).length

    const handleAnswer = useCallback((questionId, answerId) => {
        setAnswers(prev => ({...prev, [questionId]: answerId}))
    }, [])

    const handleRestart = () => {
        setAnswers({})
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    useEffect(() => {
        if (!quiz || !isFinished)
            return

        saveQuizResult(quiz.id, correctCount)
    }, [quiz, isFinished, correctCount])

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
                            questionId={q.id}
                            text={q.text}
                            answers={q.answers}
                            selectedAnswerId={answers[q.id]}
                            onAnswer={handleAnswer}
                        />
                    ))}
                    {isFinished && (
                        <QuizResult
                            results={results}
                            correctCount={correctCount}
                            total={total}
                            onRestart={handleRestart}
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