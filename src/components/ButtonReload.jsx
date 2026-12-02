const ButtonReload = () => {
    return (
        <button
            className="btn__field"
            type="button"
            onClick={() => window.location.reload()}>
                <span className="btn__text">
                    Пройти ещё раз
                </span>
        </button>
    )
}

export default ButtonReload