export function webOtpSupported() {
  return (
    typeof window !== "undefined" &&
    "OTPCredential" in window &&
    typeof navigator !== "undefined" &&
    typeof navigator.credentials?.get === "function"
  );
}

export async function requestWebOtp(signal: AbortSignal): Promise<string | null> {
  if (!webOtpSupported()) return null;
  try {
    const credential = await navigator.credentials.get({
      otp: { transport: ["sms"] },
      signal,
    } as unknown as CredentialRequestOptions);
    const code = (credential as unknown as { code?: string } | null)?.code;
    return typeof code === "string" ? code : null;
  } catch {
    return null;
  }
}
