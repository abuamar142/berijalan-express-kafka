import "dotenv/config"

const Env = {
  NODE_ENVIRONMENT: process.env.NODE_ENV || "development",
  APP: {
    PORT: process.env.APP_PORT || 3000,
    DATABASE_URL: process.env.DATABASE_BTC_URL || "",
    API_KEY: process.env.API_KEY,
  },
  OSS: {
    ENDPOINT: process.env.OSS_ENDPOINT || "",
    PORT: +(process.env.OSS_PORT || 0),
    KEY: {
      ACCESS: process.env.OSS_ACCESS_KEY || "",
      SECRET: process.env.OSS_SECRET_KEY || "",
    },
    BUCKETNAME: process.env.OSS_BUCETNAME || "",
  },
  CRYPTO: {
    SALT: process.env.CRYPTO_SALT || "salt",
    SECRET: process.env.CRYPT_SECRET || "secret",
  },
  EMAIL: {
    HOST: process.env.EMAIL_SERVICE_HOST || "",
    PORT: process.env.EMAIL_SERVICE_PORT || "",
    USER: process.env.EMAIL_SERVICE_USER || "",
    PASS: process.env.EMAIL_SERVICE_PASS || "",
  },
  PASETO: {
    SYMMETRIC_KEY: process.env.PASETO_SYMMETRIC_KEY || "symmetric_key",
    PRIVATE_KEY: process.env.PASETO_PRIVATE_KEY || "private_key",
    PUBLIC_KEY: process.env.PASETO_PUBLIC_KEY || "public_key",
  },
  KAFKA: {
    ENABLED: process.env.KAFKA_ENABLED === "true" || "false",
    CLIENT_ID: process.env.KAFKA_CLIENT_ID || "bioskop-app",
    BROKERS: process.env.KAFKA_BROKERS?.split(",") || ["localhost:9092"],
    CONSUMER_GROUP_ID: process.env.KAFKA_CONSUMER_GROUP_ID || "default-consumer-group",
  },
}

export { Env }
