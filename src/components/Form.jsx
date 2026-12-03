import { QUIZZES } from "../data/quizzes"
import useQuizResultsLocalStorage from "../hooks/useQuizResultsLocalStorage"
import Quiz from "./Quiz"
import RouterLink from "./RouterLink"

const Form = () => {
    const {
        getResultsById
    } = useQuizResultsLocalStorage()    

    return (
        <div className="form">
            <h2 className="form__title">Викторина</h2>
            <p className="form__desc">Выберите тему</p>

            {QUIZZES.map(quiz => (
                <RouterLink key={quiz.id} to={`/quizzes/${quiz.id}`}>
                    <Quiz
                        label={quiz.title}
                        text={quiz.text}
                        results={getResultsById(quiz.id)}
                    />
                </RouterLink>
            ))}
        </div>
    )
}

export default Form