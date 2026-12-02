const Example = (props) => {
    const {
        quiz
    } = props

    return (
        <div className="example__field">
            <p className="example__text">
                {quiz.question.text}
            </p>
            <span className="font-light m-0">
                Правильно: {quiz.correctAnswer.text}
            </span>
        </div>
    )
}

export default Example