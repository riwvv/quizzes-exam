import { useEffect, useState } from "react";

export const useRoute = () => {
    const [path, setPath] = useState(window.location.pathname)

    useEffect(() => {
        const onLocationChange = () => {
            setPath(window.location.pathname)
        }

        window.addEventListener('popstate', onLocationChange)

        return () => {
            window.removeEventListener('popstate', onLocationChange)
        }
    }, [])

    return path
}

const Router = (props) => {
    //пути
    const {routes} = props
    //актуальный путь
    const path = useRoute()
    //функционал страницы 404 (если пути нет)
    const Page = routes[path] ?? routes['*']

    return <Page/>
}

export default Router