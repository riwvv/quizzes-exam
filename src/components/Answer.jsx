const Answer = (props) => {
    const {
        text,
        isCorrect
    } = props
    
    return (
        <div className="answer__field">
            <p className="answer__text">
                {text}
            </p>
        </div>
    )
}

export default Answer