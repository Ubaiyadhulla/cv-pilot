import { chromium } from "playwright";

import sharp from "sharp";

import path from "node:path";

import { mkdir } from "node:fs/promises";

import { fileURLToPath } from "node:url";

import process from "node:process";

import { createServer } from "vite";


// Get current script directory

const currentFile = fileURLToPath(import.meta.url);

const currentDirectory = path.dirname(currentFile);


// Frontend root directory

const frontendRoot = path.resolve(
    currentDirectory,
    ".."
);


// Thumbnail output directory

const outputDirectory = path.join(
    frontendRoot,
    "src",
    "assets",
    "images",
    "thumbnails"
);


// Generate resume thumbnails

async function generateThumbnails() {

    let browser;

    let server;

    try {

        // Create output directory if missing

        await mkdir(outputDirectory, {
            recursive: true
        });


        // Start a temporary Vite development server

        console.log("Starting Vite server...");

        server = await createServer({

            root: frontendRoot,

            server: {
                host: "127.0.0.1",
                port: 5180,
                strictPort: false,
                open: false
            }

        });

        await server.listen();


        const baseUrl = server.resolvedUrls?.local[0];

        if (!baseUrl) {
            throw new Error("Unable to find Vite server URL.");
        }


        // Launch Chromium browser

        console.log("Launching Chromium...");

        browser = await chromium.launch({

            headless: true

        });


        // Create browser page

        const page = await browser.newPage({

            viewport: {
                width: 1440,
                height: 1800
            },

            deviceScaleFactor: 2

        });


        // Report browser errors

        page.on("pageerror", (error) => {

            console.error("Browser error:", error.message);

        });


        // Navigate to testing page

        await page.goto(

            new URL("/template-test", baseUrl).href,

            {
                waitUntil: "domcontentloaded"
            }

        );


        // Wait for template buttons

        const buttons = page.locator(
            "[data-template-id]"
        );

        await buttons.first().waitFor({

            state: "visible",
            timeout: 15000

        });


        // Automatically collect registered template IDs

        const templateIds = await buttons.evaluateAll(

            (elements) => elements.map(
                (element) => element.dataset.templateId
            )

        );


        if (templateIds.length === 0) {
            throw new Error("No templates found.");
        }


        console.log(
            `Found ${templateIds.length} templates.`
        );


        // Generate thumbnail for every template

        for (const templateId of templateIds) {

            if (!/^[a-z0-9-]+$/.test(templateId)) {
                throw new Error("Invalid template ID.");
            }


            console.log(
                `Generating ${templateId} thumbnail...`
            );


            // Select template

            const button = page.locator(
                `[data-template-id="${templateId}"]`
            );

            await button.click();


            // Wait for selection to update

            await page.locator(
                `[data-template-id="${templateId}"][aria-pressed="true"]`
            ).waitFor();


            // Locate actual resume document

            const resume = page.locator(
                '[data-testid="resume-document"] article'
            );

            await resume.waitFor({

                state: "visible"

            });


            // Wait for browser fonts to load

            await page.evaluate(async () => {

                // eslint-disable-next-line no-undef
                await document.fonts.ready;

            });


            // Capture the resume

            const screenshot = await resume.screenshot({

                type: "png",
                animations: "disabled"

            });


            // Read screenshot dimensions

            const metadata = await sharp(
                screenshot
            ).metadata();


            // Calculate first A4 page height

            const pageHeight = Math.min(

                metadata.height,

                Math.round(
                    metadata.width * 297 / 210
                )

            );


            // Create output path

            const outputPath = path.join(

                outputDirectory,

                `${templateId}.webp`

            );


            // Crop first page, resize and optimize

            await sharp(screenshot)

                .extract({

                    left: 0,
                    top: 0,

                    width: metadata.width,
                    height: pageHeight

                })

                .resize({

                    width: 800,
                    withoutEnlargement: true

                })

                .webp({

                    quality: 88

                })

                .toFile(outputPath);


            console.log(
                `${templateId}.webp generated successfully.`
            );

        }


        console.log(
            "All resume thumbnails generated successfully."
        );


    } catch (error) {

        console.error(
            "Thumbnail generation failed:",
            error
        );

        process.exitCode = 1;


    } finally {

        await browser?.close();

        await server?.close();

    }

}


generateThumbnails();