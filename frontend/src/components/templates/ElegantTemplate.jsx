import SingleColumnResume from "./shared/SingleColumnResume";

import "./ElegantTemplate.css";


function ElegantTemplate({ resume }) {

    return (

        <SingleColumnResume
            resume={resume}
            prefix="elegant"
        />

    );

}

export default ElegantTemplate;