import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const redirectMap = {
    '/streamline': 'https://dsc.gg/streamline',
}

function App() {
    const location = useLocation()

    useEffect(() => {
        const redirectUrl = redirectMap[location.pathname]
        if (redirectUrl) {
            window.location.replace(redirectUrl)
        }
    }, [location])

    return (
        <div>
            <h1>Redirecting...</h1>
            <p>If you are not redirected, please check the URL.</p>
        </div>
    )
}

export default App
