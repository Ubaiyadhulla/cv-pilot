import { Routes, Route } from "react-router";

import Home from "./pages/Home";
import Templates from "./pages/Templates";

import BuilderLayout from "./layouts/BuilderLayout";

import BuilderContact from "./pages/BuilderContact";
import BuilderExperience from "./pages/BuilderExperience";
import BuilderEducation from "./pages/BuilderEducation";
import BuilderSkills from "./pages/BuilderSkills";
import BuilderSummary from "./pages/BuilderSummary";
import BuilderDownload from "./pages/BuilderDownload";

import TemplateTest from "./pages/TemplateTest";
import ResumePrint from "./pages/ResumePrint";

import ResumePdf from "./pages/ResumePdf";


function App() {

    return (

        <Routes>

            {/* Public routes */}

            <Route
                path="/"
                element={<Home />}
            />

            <Route
                path="/templates"
                element={<Templates />}
            />
            <Route
                path="/resume-pdf"
                element={<ResumePdf />}
            />


            {/* Development-only routes */}

            {import.meta.env.DEV && (

                <>

                    <Route
                        path="/template-test"
                        element={<TemplateTest />}
                    />

                    <Route
                        path="/resume-print"
                        element={<ResumePrint />}
                    />

                </>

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


            {/* 404 page */}

            <Route
                path="*"
                element={<h1>Page Not Found</h1>}
            />

        </Routes>

    );

}

export default App;