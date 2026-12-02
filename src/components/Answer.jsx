const Answer = (props) => {
    const {
        text,
        statusClass = '',
        isDisabled = false,
        onClick
    } = props
    
    return (
        <button
            type="button" 
            className={`answer__field ${statusClass}`}
            disabled={isDisabled}
            onClick={onClick}>
            <span className="answer__text">
                {text}
            </span>
        </button>
    )
}

export default Answer