const ProgressBar = (props) => {
    const {
        value = 0,
        max = 4
    } = props

    return (
        <div className="w-full">
            <h3 className="progress__label">
                Отвечено {value} из {max}
            </h3>
            <div className="progress__track">
                <div className="progress__fill" style={{ width: `${max > 0 ? (value / max) * 100 : 0}%` }}/>
            </div>
        </div>
    )
}

export default ProgressBar