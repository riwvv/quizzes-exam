import ButtonReload from "./ButtonReload"
import Example from "./Example"

const QuizResult = (props) => {
    const {
        results,
        total
    } = props

    const correctCount = results.filter(r => r.isCorrect).length
    const percent = total > 0 ? Math.round((correctCount / total) * 100) : 0

    const incorrect = results.filter(r => !r.isCorrect)

    return (
        <div className="m-2">
            <hr className="result__line"/>
            <h3 className="result__text">Результат</h3>

            <div className="max-w-full w-full items-center justify-center bg-gray-100 rounded-xl py-2">
                <h1 className="result__score">
                    {correctCount} из {total}
                </h1>
                <p className="result__message">
                    {(percent < 100) ? (
                        <span>
                            {percent}% · Попробуйте ещё раз
                        </span>
                    ) : (
                        <span>
                            {percent}% · Идеально!
                        </span>
                    )}
                </p>
            </div>

            {(percent < 100) && (
                <div>
                    <p className="quiz__title">
                        Над этим стоит поработать
                    </p>
                    {incorrect.map(q => (
                        <Example
                            key={q.id}
                            quiz={q}
                        />
                    ))}
                </div>
            )}
            
            <ButtonReload/>
        </div>
    )
}

export default QuizResult