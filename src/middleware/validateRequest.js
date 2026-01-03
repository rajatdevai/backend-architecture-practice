  const page = parseInt(req.query.page || "1");
  const limit = parseInt(req.query.limit || "10");

export async function validateRequest(schema) {
    return async (req, res, next) => {
        try {
            await schema.validate(req.body);
 if (page < 1) {
    return res.status(400).json({ error: "Invalid page number" });
  }

  if (limit < 1 || limit > 100) {
    return res.status(400).json({
      error: "Limit must be between 1 and 100"
    });
  }

  req.pagination = {
    page,
    limit,
    offset: (page - 1) * limit
  };




            return next();
        } catch (error) {
            return res.status(400).json({ message: "Validation failed", errors: error.errors });
            console.error(error);
        }
    };
}