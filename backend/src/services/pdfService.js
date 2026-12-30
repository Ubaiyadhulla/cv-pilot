import { chromium } from "playwright";

import process from "node:process";

import {
    resumeSchema
} from "../validators/resumeSchema.js";


// Generate resume PDF

export async function generateResumePdf(resumeData) {

    // Validate data before opening Chromium

    const resume = resumeSchema.parse(resumeData);


    // Read frontend URL

    const frontendUrl = process.env.FRONTEND_URL;

    if (!frontendUrl) {

        throw new Error(
            "FRONTEND_URL is not configured"
        );

    }


    const printUrl = new URL(
        "/resume-pdf",
        frontendUrl
    );

    const dataUrl = new URL(
        "/api/internal/resume-data",
        frontendUrl
    );


    let browser;


    try {

        // Launch browser

        browser = await chromium.launch({

            headless: true

        });


        // Create isolated context

        const context = await browser.newContext({

            serviceWorkers: "block"

        });


        const page = await context.newPage();


        // Restrict requests to the configured frontend

        await context.route("**/*", async (route) => {

            const requestUrl = new URL(
                route.request().url()
            );


            if (requestUrl.origin !== printUrl.origin) {

                return route.abort();

            }


            // Supply resume information directly

            if (requestUrl.href === dataUrl.href) {

                return route.fulfill({

                    status: 200,

                    contentType: "application/json",

                    headers: {
                        "Cache-Control": "no-store"
                    },

                    body: JSON.stringify(resume)

                });

            }


            return route.continue();

        });


        // Enable print CSS

        await page.emulateMedia({

            media: "print"

        });


        // Open React rendering page

        const response = await page.goto(

            printUrl.href,

            {
                waitUntil: "domcontentloaded",
                timeout: 30000
            }

        );


        if (!response?.ok()) {

            throw new Error(
                "Failed to open PDF rendering page"
            );

        }


        // Wait for React to render or report failure

        await page.locator(
            '[data-pdf-ready="true"] article, [data-pdf-error="true"]'
        ).first().waitFor({

            state: "visible",
            timeout: 15000

        });


        // Check for rendering failure

        const hasError = await page.locator(
            '[data-pdf-error="true"]'
        ).count();


        if (hasError > 0) {

            throw new Error(
                "Resume rendering failed"
            );

        }


        // Wait for fonts

        await page.evaluate(async () => {

            await document.fonts.ready;

        });


        // Generate PDF

        const pdfBuffer = await page.pdf({

            format: "A4",

            printBackground: true,

            displayHeaderFooter: false,

            preferCSSPageSize: true,

            scale: 1

        });


        return pdfBuffer;


    } finally {

        await browser?.close();

    }

}