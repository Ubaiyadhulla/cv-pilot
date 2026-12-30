import api from "./api";


// Request resume PDF from backend

export async function generateResumePdf(resumeData) {

    try {

        const response = await api.post(

            "/resumes/pdf",

            resumeData,

            {
                responseType: "blob",
                timeout: 60000
            }

        );


        // Verify PDF response

        if (!response.data.type.includes("application/pdf")) {

            throw new Error("Invalid PDF response.");

        }


        return response.data;


    } catch (error) {

        // Handle backend validation errors

        if (error.response?.data instanceof Blob) {

            const text = await error.response.data.text();

            let errorData;

            try {

                errorData = JSON.parse(text);

            } catch {

                throw new Error(
                    "Unable to generate PDF. Please try again."
                );

            }


            throw new Error(

                errorData.errors?.[0]?.message ||

                errorData.message ||

                "PDF generation failed.",
                { cause: error }

            );

        }


        // Handle timeout errors

        if (error.code === "ECONNABORTED") {

            throw new Error(
                "PDF generation timed out. Please try again.",
                { cause: error }
            );

        }


        // Handle network errors

        if (error.code === "ERR_NETWORK") {

            throw new Error(
                "Unable to connect to the server.",
                { cause: error }
            );

        }


        throw error;

    }

}