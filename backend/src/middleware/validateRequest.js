function validateRequest(schema) {

    return (req, res, next) => {

        // Validate incoming request body

        const result = schema.safeParse(req.body);


        // Handle validation failure

        if (!result.success) {

            const errors = result.error.issues.map(
                (issue) => ({

                    field: issue.path.join("."),

                    message: issue.message

                })
            );


            return res.status(400).json({

                success: false,

                message: "Validation failed",

                errors

            });

        }


        // Store validated and normalized data

        req.validatedData = result.data;


        // Continue to the controller

        next();

    };

}

export default validateRequest;