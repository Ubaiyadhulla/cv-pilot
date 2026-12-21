import { Routes, Route } from "react-router";

import Home from "./pages/Home";
import Templates from "./pages/Templates";
import BuilderContact from "./pages/BuilderContact";

import BuilderLayout from "./layouts/BuilderLayout";
import BuilderExperience from "./pages/BuilderExperience";


function App() {

    return (
        <Routes>

            <Route path="/" element={<Home />} />

            <Route
                path="/templates"
                element={<Templates />}
            />

            {/* Nested builder routes */}

            <Route
                path="/builder"
                element={<BuilderLayout />}
            >

                <Route
                    index
                    element={<BuilderContact />}
                />

                <Route
                    path="contact"
                    element={<BuilderContact />}
                />

                <Route
                    path="experience"
                    element={<BuilderExperience />}
                />

                <Route
                    path="education"
                    element={<h1>Education Form</h1>}
                />

                <Route
                    path="skills"
                    element={<h1>Skills & Projects Form</h1>}
                />

                <Route
                    path="summary"
                    element={<h1>Professional Summary Form</h1>}
                />

                <Route
                    path="download"
                    element={<h1>Download Resume</h1>}
                />

            </Route>

            <Route
                path="*"
                element={<h1>Page Not Found</h1>}
            />

        </Routes>
    )
}

export default App