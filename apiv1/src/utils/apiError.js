// Error aplikasi dengan status HTTP. Route cukup melempar kelas ini.
class ApiError extends Error {
  constructor(message, statusCode = 500, details) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.details = details;
  }
}

export default ApiError;
