const Answer = (props) => {
    const {
        text,
        isSelected,
        onClick
    } = props
    
    return (
        <button
            type="button" 
            className={`answer__field ${isSelected ? 'answer__field__selected' : ''}`}
            onClick={onClick}>
            <p className="answer__text">
                {text}
            </p>
        </button>
    )
}

export default Answer