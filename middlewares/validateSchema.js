function validateSchema(schema, source = "body") {
  return (req, res, next) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      const errors = result.error.issues.map((issue) => {
        return {
          field: issue.path[0],
          message: issue.message,
        };
      });
      return res.status(400).json({
        message: "Erros de validação.",
        errors,
      });
    }

    req[source] = result.data;
    next();
  };
}

export default validateSchema;
