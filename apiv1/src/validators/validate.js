// Menjalankan skema Zod pada req.body. Error diteruskan ke errorHandler.
export function validate(schema) {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return next(result.error);
    }

    // Data yang sudah lolos validasi, termasuk nilai default, menggantikan body mentah.
    req.body = result.data;
    next();
  };
}
