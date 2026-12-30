import { generateResumePdf }
    from "../services/pdfService.js";


// Download resume PDF

export async function downloadResumePdf(req, res) {

    try {

        // Get validated resume data

        const resumeData = req.validatedData;


        // Generate PDF

        const pdfBuffer = await generateResumePdf(
            resumeData
        );


        // Generate safe filename

        const fullName = resumeData.personalDetails.fullName;

        const safeName = fullName
            .trim()
            .replace(/[^a-zA-Z0-9]+/g, "_")
            .replace(/^_+|_+$/g, "")
            .slice(0, 80);


        const fileName = `${safeName || "Resumee"}_Resume.pdf`;


        // Set response headers

        res.setHeader(
            "Content-Type",
            "application/pdf"
        );

        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${fileName}"`
        );

        res.setHeader(
            "Cache-Control",
            "no-store"
        );


        // Send PDF

        return res.status(200).send(pdfBuffer);


    } catch (error) {

        console.error(
            "PDF generation failed:",
            error.name
        );


        return res.status(500).json({

            success: false,

            message: "Unable to generate resume PDF. Please try again."

        });

    }

}