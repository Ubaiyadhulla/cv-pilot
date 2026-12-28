import SingleColumnResume from "./shared/SingleColumnResume";

import "./MinimalTemplate.css";


function MinimalTemplate({ resume }) {

    return (

        <SingleColumnResume
            resume={resume}
            prefix="minimal"
        />

    );

}

export default MinimalTemplate;