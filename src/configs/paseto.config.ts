import { createSecretKey } from "crypto"
import { V3 } from "paseto"
import { Env } from "./env.config"

export const pasetoKeys = {
  symmetricKey: createSecretKey(Buffer.from(Env.PASETO.SYMMETRIC_KEY, "hex")),
}

export const pasetoV3 = V3
