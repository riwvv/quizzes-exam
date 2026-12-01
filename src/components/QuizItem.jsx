import Answer from "./Answer"

const QuizItem = (props) => {
    const {
        text,
        answers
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
                    isCorrect={a.isCorrect}
                />
            ))}
        </div>
    )
}

export default QuizItem