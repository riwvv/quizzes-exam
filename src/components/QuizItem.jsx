import { memo } from "react"
import Answer from "./Answer"

const QuizItem = (props) => {
    const {
        text,
        questionId,
        answers,
        selectedAnswerId,
        onAnswer
    } = props

    const isAnswered = selectedAnswerId !== undefined
    const selectedAnswer = answers.find(a => a.id === selectedAnswerId)
    const isCorrect = selectedAnswer?.isCorrect === true
    const correctAnswer = answers.find(a => a.isCorrect)

    const getStatusClass = (answer) => {
        if (!isAnswered) 
            return ''

        if (answer.isCorrect) 
            return 'answer__field__correct'

        if (answer.id === selectedAnswerId) 
            return 'answer__field__wrong'

        return ''
    }

    return (
        <div className="mb-5">
            <h3 className="quiz__title">
                {text}
            </h3>
            {answers.map(a => (
                <Answer
                    key={a.id}
                    text={a.text}
                    statusClass={getStatusClass(a)}
                    isDisabled={isAnswered}
                    onClick={() => onAnswer(questionId, a.id)}
                />
            ))}
            {isAnswered && (
                isCorrect ? (
                    <div className="verdict verdict__correct">
                        <span>
                            Верно!
                        </span>
                    </div>
                ) : (
                    <div className="verdict verdict__wrong">
                        <span className="font-semibold">
                            Неверно
                        </span>
                        <span className="block">
                            Правильный ответ: {correctAnswer?.text}
                        </span>
                    </div>
                )
            )}
        </div>
    )
}

export default memo(QuizItem)