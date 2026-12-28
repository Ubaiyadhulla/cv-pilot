import { getBulletPoints } from "../../../utils/resumeUtils";

function ResumeBulletList({ description, className = "" }) {

    const points = getBulletPoints(description);

    if (points.length === 0) {
        return null;
    }

    return (

        <ul className={className}>

            {points.map((point, index) => (

                <li key={index}>
                    {point}
                </li>

            ))}

        </ul>

    );

}

export default ResumeBulletList;