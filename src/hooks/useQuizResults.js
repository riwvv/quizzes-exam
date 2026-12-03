import { useCallback, useEffect, useState } from "react"
import useQuizResultsLocalStorage from "./useQuizResultsLocalStorage"

const useQuizResults = () => {
    const {
        savedResults,
        saveResults
    } = useQuizResultsLocalStorage()

    const [results, setResults] = useState(savedResults ?? {})

    const saveQuizResult = useCallback((quizId, correct) => {
        setResults(prev => {
            const prevResult = prev[quizId] ?? -1

            if (correct <= prevResult)
                return prev

            return {
                ...prev,
                [quizId]: correct
            }
        })
    }, [])

    const getQuizResult = useCallback((quizId) => {
        return results[quizId] ?? null
    }, [results])

    useEffect(() => {
        saveResults(results)
    }, [results])

    return {
        results,
        saveQuizResult,
        getQuizResult
    }
}

export default useQuizResults