import { Router } from "express";

import { downloadResumePdf }
    from "../controllers/pdfController.js";

import validateRequest
    from "../middleware/validateRequest.js";

import { resumeSchema }
    from "../validators/resumeSchema.js";


const router = Router();


// Generate and download resume PDF

router.post(

    "/pdf",

    validateRequest(resumeSchema),

    downloadResumePdf

);


export default router;