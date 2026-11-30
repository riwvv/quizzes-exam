import Quiz from "./Quiz"

const Form = () => {

    return (
        <div className="form">
            <h2 className="form__title">Викторина</h2>
            <p className="form__desc">Выберите тему</p>

            <Quiz
                label="React"
                text="Компаненты, хуки и состояния"
                results={3}/>
            <Quiz
                label="Геншин"
                text="Персонажи, стихии и путешествия"
                results={1}/>
            <Quiz
                label="Коты"
                text="Самые важные вопросы"
                results={0}/>
        </div>
    )
}

export default Form