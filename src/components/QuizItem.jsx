import Answer from "./Answer"

const QuizItem = (props) => {
    const {
        text,
        answers,
        selectedAnswerId,
        onAnswer
    } = props

    return (
        <div className="">
            <h3 className="quiz__title">
                {text}
            </h3>
            {answers.map(a => (
                <Answer
                    key={a.id}
                    text={a.text}
                    isSelected={a.id === selectedAnswerId}
                    onClick={() => onAnswer(a.id)}
                />
            ))}
        </div>
    )
}

export default QuizItem