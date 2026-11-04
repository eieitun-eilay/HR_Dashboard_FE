
export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (!error) return fallback;

  const response = (error as { response?: { data?: unknown } }).response;
  const data = response?.data;

  if (data && typeof data === "object") {
    const { detail, message, error: rawError } = data as {
      detail?: unknown;
      message?: unknown;
      error?: unknown;
    };
    if (typeof detail === "string" && detail) return detail;
    if (typeof message === "string" && message) return message;
    if (typeof rawError === "string" && rawError) return rawError;
  }

  if (typeof data === "string" && data) return data;

  const message = (error as { message?: unknown }).message;
  if (typeof message === "string" && message) return message;

  return fallback;
}
