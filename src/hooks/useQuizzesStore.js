const useQuizzesStore = () => {
    const savedQuizzes = localStorage.getItem('quizzes')

    const saveQuizzes = (quizzes) => {
        localStorage.setItem('quizzes', JSON.stringify(quizzes))
    }

    const getQuizzes = () => {
        const raw = localStorage.getItem('quizzes')
        return raw ? JSON.parse(raw) : []
    }

    const getQuizById = (id) => {
        const quizzes = getQuizzes()
        return quizzes.find(quiz => quiz.id === id) ?? null
    }

    return {
        savedQuizzes: savedQuizzes ? JSON.parse(savedQuizzes) : null,
        saveQuizzes,
        getQuizzes,
        getQuizById
    }
}

export default useQuizzesStore