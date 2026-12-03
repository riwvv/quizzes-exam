const ButtonRestart = (props) => {
    const {
        onClick
    } = props

    return (
        <button
            className="btn__field"
            type="button"
            onClick={onClick}>
                <span className="btn__text">
                    Пройти ещё раз
                </span>
        </button>
    )
}

export default ButtonRestart