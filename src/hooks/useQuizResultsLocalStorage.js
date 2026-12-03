const useQuizResultsLocalStorage = () => {
    const savedResults = localStorage.getItem('quiz-results')

    const saveResults = (results) => {
        localStorage.setItem('quiz-results', JSON.stringify(results))
    }

    const getResults = () => {
        const raw = localStorage.getItem('quiz-results')
        return raw ? JSON.parse(raw) : {}
    }

    const getResultsById = (id) => {
        const results = getResults()
        return results[id] ?? null
    }

    return {
        savedResults: savedResults ? JSON.parse(savedResults) : null,
        saveResults,
        getResults,
        getResultsById
    }
}

export default useQuizResultsLocalStorage