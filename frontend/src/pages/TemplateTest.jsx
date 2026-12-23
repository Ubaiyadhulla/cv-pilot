import ClassicTemplate from "../components/templates/ClassicTemplate";

import { sampleResume } from "../data/sampleResume";


function TemplateTest() {

    return (

        <div className="
            min-h-screen
            bg-gray-200
            overflow-x-auto
            p-6
        ">

            <div className="
                w-fit
                mx-auto
                shadow-xl
            ">

                <ClassicTemplate
                    resume={sampleResume}
                />

            </div>

        </div>

    );

}


export default TemplateTest;