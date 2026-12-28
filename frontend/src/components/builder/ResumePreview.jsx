import {
    useRef,
    useState,
    useLayoutEffect
} from "react";

import useResumeStore from "../../store/resumeStore";

import TemplateRenderer from "./TemplateRenderer";


function ResumePreview() {

    // Resume data

    const resume = useResumeStore();

    const templateId = resume.templateId;


    // DOM references

    const containerRef = useRef(null);

    const resumeRef = useRef(null);


    // Preview dimensions

    const [scale, setScale] = useState(1);

    const [previewHeight, setPreviewHeight] = useState(0);


    useLayoutEffect(() => {

        const container = containerRef.current;

        const documentElement = resumeRef.current;


        if (!container || !documentElement) {
            return;
        }


        // Calculate preview scale

        const updatePreview = () => {

            const availableWidth = container.clientWidth;

            const originalWidth = documentElement.offsetWidth;

            const originalHeight = documentElement.offsetHeight;


            if (availableWidth === 0 || originalWidth === 0) {
                return;
            }


            const newScale = Math.min(
                availableWidth / originalWidth,
                1
            );


            setScale(newScale);

            setPreviewHeight(originalHeight * newScale);

        };


        // Calculate initial dimensions

        updatePreview();


        // Observe dimension changes

        const observer = new ResizeObserver(updatePreview);

        observer.observe(container);

        observer.observe(documentElement);


        // Cleanup

        return () => {
            observer.disconnect();
        };

    }, [templateId]);


    // Missing template

    if (!templateId) {

        return (

            <div className="bg-gray-200 rounded-card p-6">

                <p className="text-center text-muted">
                    Please select a resume template.
                </p>

            </div>

        );

    }


    return (

        <div className="
            bg-gray-200
            rounded-card
            p-4
            md:p-6
            w-full
            min-w-0
        ">

            {/* Available preview area */}

            <div
                ref={containerRef}
                className="w-full min-w-0"
            >

                {/* Reserve scaled document space */}

                <div
                    className="
                        relative
                        mx-auto
                        overflow-hidden
                        shadow-md
                        bg-white
                    "
                    style={{
                        width: `calc(210mm * ${scale})`,
                        height: `${previewHeight}px`
                    }}
                >

                    {/* Original A4 document */}

                    <div
                        ref={resumeRef}
                        className="absolute top-0 left-0 bg-white"
                        style={{
                            width: "210mm",
                            minHeight: "297mm",
                            transform: `scale(${scale})`,
                            transformOrigin: "top left"
                        }}
                    >

                        <TemplateRenderer
                            templateId={templateId}
                            resume={resume}
                        />

                    </div>

                </div>

            </div>

        </div>

    );

}

export default ResumePreview;