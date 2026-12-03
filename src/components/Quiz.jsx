const Quiz = (props) => {
    const {
        label,
        text,
        results
    } = props

    return (
        <div className="quiz">
            <h3 className="quiz__title">
                {label}
            </h3>
            <p className="quiz__text">
                {text}
            </p>
            <span className="quiz__res">
                {results !== null ? `Лучший результат: ${results}` : "Ещё не проходили"}
            </span>
        </div>
    )
}

export default Quiz