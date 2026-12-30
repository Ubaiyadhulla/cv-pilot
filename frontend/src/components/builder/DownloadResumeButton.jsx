import { useState } from "react";

import { FiDownload, FiLoader } from "react-icons/fi";

import useResumeStore from "../../store/resumeStore";

import { resumeSchema } from "../../validations/resumeSchema";

import { generateResumePdf } from "../../services/pdfService";

import { downloadFile } from "../../utils/downloadFile";


function DownloadResumeButton({ disabled = false }) {

    const [isDownloading, setIsDownloading] = useState(false);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState(false);


    const handleDownload = async () => {

        if (isDownloading || disabled) return;


        setError("");

        setSuccess(false);


        try {

            // Read latest Zustand data

            const resume = useResumeStore.getState();


            // Validate resume

            const result = resumeSchema.safeParse(resume);


            if (!result.success) {

                setError(result.error.issues[0].message);

                return;

            }


            setIsDownloading(true);


            // Request PDF from backend

            const pdfBlob = await generateResumePdf(
                result.data
            );


            // Generate filename

            const fullName = result.data.personalDetails.fullName;

            const safeName = fullName
                .trim()
                .replace(/[^a-zA-Z0-9]+/g, "_")
                .replace(/^_+|_+$/g, "")
                .slice(0, 80);


            const fileName =
                `${safeName || "Resumee"}_Resume.pdf`;


            // Download PDF

            downloadFile(pdfBlob, fileName);


            setSuccess(true);


        } catch (err) {

            setError(
                err.message || "Unable to download resume."
            );

        } finally {

            setIsDownloading(false);

        }

    };


    return (

        <div className="space-y-4">

            <button
                type="button"
                onClick={handleDownload}
                disabled={disabled || isDownloading}
                aria-busy={isDownloading}
                className="
                    w-full
                    flex items-center justify-center
                    gap-3
                    bg-primary
                    hover:bg-primary-hover
                    text-white
                    font-body
                    font-semibold
                    rounded-button
                    px-6 py-4
                    transition-colors
                    duration-200
                    disabled:opacity-50
                    disabled:cursor-not-allowed
                "
            >

                {isDownloading ? (

                    <>
                        <FiLoader
                            className="animate-spin"
                            size={20}
                        />

                        Generating PDF...
                    </>

                ) : (

                    <>
                        <FiDownload size={20} />

                        Download PDF
                    </>

                )}

            </button>


            {error && (

                <p role="alert" className="text-sm text-error">
                    {error}
                </p>

            )}


            {success && (

                <p role="status" className="text-sm text-success">
                    Your PDF download has started.
                </p>

            )}

        </div>

    );

}

export default DownloadResumeButton;