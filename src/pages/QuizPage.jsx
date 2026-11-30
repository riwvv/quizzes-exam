import FormQuiz from "../components/FormQuiz"

const QuizPage = (props) => {
    const {
        params
    } = props

    return (
        <div className="page">
            <FormQuiz
                params={params}
            />
        </div>
    )
}

export default QuizPage