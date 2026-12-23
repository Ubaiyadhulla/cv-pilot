import { Routes, Route } from "react-router";

import Home from "./pages/Home";
import Templates from "./pages/Templates";
import BuilderContact from "./pages/BuilderContact";

import BuilderLayout from "./layouts/BuilderLayout";
import BuilderExperience from "./pages/BuilderExperience";
import BuilderEducation from "./pages/BuilderEducation";
import BuilderSkills from "./pages/BuilderSkills";
import BuilderSummary from "./pages/BuilderSummary";
import BuilderDownload from "./pages/BuilderDownload";

import TemplateTest from "./pages/TemplateTest";


function App() {

    return (
        <Routes>

            <Route path="/" element={<Home />} />

            <Route
                path="/templates"
                element={<Templates />}
            />

            {import.meta.env.DEV && (

    <Route
        path="/template-test"
        element={<TemplateTest />}
    />

)}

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
                    element={<BuilderEducation />}
                />

                <Route
                    path="skills"
                    element={<BuilderSkills />}
                />

                <Route
                    path="summary"
                    element={<BuilderSummary />}
                />

                <Route
                    path="download"
                    element={<BuilderDownload />}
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