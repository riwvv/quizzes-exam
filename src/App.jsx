import MainPage from "./pages/MainPage"
import Router from "./Router"

const App = () => {
  const routes = {
    '/': MainPage,
    '*': () => <div>404 Страница не найдена</div>
  }

  return (
    <Router routes={routes}/>
  )
}

export default App
