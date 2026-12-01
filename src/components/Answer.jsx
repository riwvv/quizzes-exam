const Answer = (props) => {
    const {
        text,
        isCorrect
    } = props
    
    return (
        <div className="w-full border border-gray-400 rounded-2xl px-4 py-2 m-3">
            <p className="quiz__text">
                {text}
            </p>
        </div>
    )
}

export default Answer