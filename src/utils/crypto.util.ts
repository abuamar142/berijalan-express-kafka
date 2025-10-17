import CryptoJS from "crypto-js"

import { Env as env } from "../configs/env.config"

const secretKey = env.CRYPTO.SECRET || "secret"
const saltString = env.CRYPTO.SALT || "salt"
const saltHex = Buffer.from(saltString, "utf8").toString("hex")
const saltKey = CryptoJS.enc.Hex.parse(saltHex)

const key = CryptoJS.PBKDF2(secretKey, saltKey, {
  keySize: 256 / 32,
  iterations: 65536,
  hasher: CryptoJS.algo.SHA256,
})

export function encryptAES(strToEncrypt: string) {
  try {
    const iv = CryptoJS.lib.WordArray.random(16)
    const encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(strToEncrypt), key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    })
    return iv.toString(CryptoJS.enc.Hex) + ":" + encrypted.toString()
  } catch (e) {
    return `Error while encrypting: ${e}`
  }
}

export function decryptAES(strToDecrypt: string) {
  try {
    const [ivHex, encryptedText] = strToDecrypt.split(":")
    const iv = CryptoJS.enc.Hex.parse(ivHex)
    const decrypted = CryptoJS.AES.decrypt(encryptedText, key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    })
    return decrypted.toString(CryptoJS.enc.Utf8)
  } catch (e) {
    return `Error while decrypting: ${e}`
  }
}
