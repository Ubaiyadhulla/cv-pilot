import { Routes, Route } from 'react-router'
import Home from './pages/Home'

const App = () => {
    return (
        <Routes>

            <Route path="/" element={<Home />} />

            <Route
                path="/templates"
                element={<h1>Template Selection Page</h1>}
            />

            <Route
                path="/builder/contact"
                element={<h1>Resume Builder Page</h1>}
            />

            <Route
                path="*"
                element={<h1>Page Not Found</h1>}
            />

        </Routes>
    )
}

export default App