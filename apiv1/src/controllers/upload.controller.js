/**
 * Upload gambar.
 * Frontend kirim FormData dengan field "image".
 * Backend simpan file ke /uploads dan kembalikan URL-nya.
 */
export function uploadPortfolioImage(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "File gambar wajib diunggah (field: image)",
      });
    }

    // Path publik yang dilayani express.static("/uploads")
    const url = `/uploads/${req.file.filename}`;

    res.status(201).json({
      success: true,
      data: {
        url,
        filename: req.file.filename,
        originalName: req.file.originalname,
        size: req.file.size,
        mimeType: req.file.mimetype,
      },
    });
  } catch (error) {
    next(error);
  }
}
