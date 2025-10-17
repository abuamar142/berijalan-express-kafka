export interface IPasetoPayload extends Record<PropertyKey, unknown> {
  jti: string
  iat: string
  exp: string
  sub: string
  aud: string
  iss: string
  role: "ADMIN" | "USER"
}

export const CODES = {
  PasetoNotSupported: "ERR_PASETO_NOT_SUPPORTED",
  PasetoDecryptionFailed: "ERR_PASETO_DECRYPTION_FAILED",
  PasetoInvalid: "ERR_PASETO_INVALID",
  PasetoVerificationFailed: "ERR_PASETO_VERIFICATION_FAILED",
  IPasetoPayloadInvalid: "ERR_PASETO_PAYLOAD_INVALID",
  PasetoClaimInvalid: "ERR_PASETO_CLAIM_INVALID",
  PasetoPurposeInvalid: "ERR_PASETO_PURPOSE_INVALID",
  PasetoFormatInvalid: "ERR_PASETO_FORMAT_INVALID",
  PasetoKeyInvalid: "ERR_PASETO_KEY_INVALID",
  PasetoTokenInvalid: "ERR_PASETO_TOKEN_INVALID",
  PasetoFooterInvalid: "ERR_PASETO_FOOTER_INVALID",
  PasetoSignatureInvalid: "ERR_PASETO_SIGNATURE_INVALID",
}
export class PasetoError extends Error {
  code: string
  constructor(message: string) {
    super(message)
    this.name = this.constructor.name
    this.code = CODES[this.constructor.name as keyof typeof CODES]
  }
}
