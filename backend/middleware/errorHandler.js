export function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  console.error(error);
  if (error.name === "ValidationError") {
    const errors = Object.fromEntries(Object.entries(error.errors).map(([key, value]) => [key, value.message]));
    return res.status(400).json({ success: false, message: "Validation failed", errors });
  }
  if (error.name === "CastError") return res.status(400).json({ success: false, message: "Invalid value supplied" });
  res.status(500).json({ success: false, message: "Server error. Please try again." });
}
