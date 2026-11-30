import MainPage from "./pages/MainPage"
import QuizPage from "./pages/QuizPage"
import Router from "./Router"

const App = () => {
  const routes = {
    '/quizzes': MainPage,
    '/quizzes/:id': QuizPage,
    '*': () => <div>404 Страница не найдена</div>
  }

  return (
    <Router routes={routes}/>
  )
}

export default App
