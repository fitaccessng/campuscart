export type LoginPayload =
  | { email: string; password: string }
  | { phone: string; password: string };

export function normalizeEmail(input: string) {
  return input.trim().toLowerCase();
}

export function normalizePhone(input: string) {
  const digits = input.replace(/[^\d]/g, "");
  if (!digits) return "";

  // Mirror the backend phone canonicalization so Nigerian numbers match regardless of input format.
  if (digits.startsWith("234") && digits.length >= 13) {
    return `0${digits.slice(3)}`;
  }

  if (digits.length === 10 && !digits.startsWith("0")) {
    return `0${digits}`;
  }

  return digits;
}

export function buildLoginPayload(contactValue: string, password: string) {
  const trimmed = contactValue.trim();

  if (!trimmed) {
    return { phone: "", password } as LoginPayload;
  }

  if (trimmed.includes("@")) {
    return { email: normalizeEmail(trimmed), password };
  }

  return { phone: normalizePhone(trimmed), password };
}

export function isEmailIdentity(contactValue: string) {
  return contactValue.trim().includes("@");
}

export type LoginFailureKind = "identity" | "password" | "unknown";

export type LoginDebugBanner = {
  kind: LoginFailureKind;
  title: string;
  message: string;
};

function getAxiosDetail(error: unknown) {
  if (!error || typeof error !== "object") return null;

  const response = "response" in error ? (error as { response?: { data?: { detail?: unknown; message?: unknown }; status?: number } }).response : undefined;
  const detail = response?.data?.detail ?? response?.data?.message;
  if (typeof detail === "string") return detail;

  if (error instanceof Error && error.message) return error.message;
  return null;
}

export function getLoginDebugBanner(contactValue: string, error: unknown): LoginDebugBanner {
  const detail = getAxiosDetail(error)?.trim() ?? "";
  const identityLabel = isEmailIdentity(contactValue) ? "email address" : "phone number";
  const lowerDetail = detail.toLowerCase();

  if (lowerDetail.includes("password is incorrect")) {
    return {
      kind: "password",
      title: "Password issue",
      message: "That account exists, but the password does not match. Try the saved password or reset it.",
    };
  }

  if (
    lowerDetail.includes("no account was found") ||
    lowerDetail.includes("account not found") ||
    lowerDetail.includes("user not found") ||
    lowerDetail.includes("email or phone is required") ||
    lowerDetail.includes("invalid credentials")
  ) {
    return {
      kind: "identity",
      title: "Identity issue",
      message: `No account matches that ${identityLabel}. Check the login identity and try again.`,
    };
  }

  if (detail) {
    return {
      kind: "unknown",
      title: "Login failed",
      message: detail,
    };
  }

  return {
    kind: "unknown",
    title: "Login failed",
    message: `We could not verify that ${identityLabel} and password combination right now.`,
  };
}
