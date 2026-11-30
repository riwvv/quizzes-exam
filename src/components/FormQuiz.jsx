import ProgressBar from "./ProgressBar"
import { QUIZZES } from "../data/quizzes"

const FormQuiz = (props) => {
    const {
        params
    } = props
    
    const quiz = QUIZZES.find(q => q.id === params.id)

    return (
        <div className="form">
            {!quiz ? (<p>Тест ненайден!</p>) : (
                <>
                    <h3 className="form__quiz__title">
                        {quiz.title}
                    </h3>
                    <ProgressBar
                        max={quiz.questions.length}
                    />
                    <p className="form__quiz__desc">
                        Ответьте на все вопросы, чтобы увидеть результат
                    </p>
                
                </>
            )}
        </div>
    )
}

export default FormQuiz