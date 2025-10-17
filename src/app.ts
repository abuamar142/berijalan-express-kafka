import cookieParser from "cookie-parser"
import dayjs from "dayjs"
import timezone from "dayjs/plugin/timezone"
import utc from "dayjs/plugin/utc"
import express from "express"
import helmet from "helmet"
import logger from "morgan"
import path from "path"
import { Env } from "./configs/env.config"
import { ensureMinioBucketExists } from "./configs/minio.config"
import router from "./routers"
import { globalErrorContinuer, globalErrorHandler } from "./utils/error.util"
import { sanitizeBody } from "./utils/req.util"
import { disconnectKafka, initializeKafkaApp } from "@configs/kafka.config"

dayjs.extend(utc)
dayjs.extend(timezone)
ensureMinioBucketExists()

const app = express()

app.request.sanitizeBody = sanitizeBody
app.disable("x-powered-by")

app.set("views", path.join(__dirname, "views"))
app.set("view engine", "pug")

app.use(helmet())
// app.use(cors(corsOptions))
app.use(logger("dev"))
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use(cookieParser())
app.use(express.static(path.join(__dirname, "public")))

app.use("/btc", router)

app.use(globalErrorContinuer)
app.use(globalErrorHandler)

const gracefulShutdown = async (signal: string) => {
  console.log(`\n${signal} received. Starting graceful shutdown...`)

  try {
	  // tambahkan kafka disconnector disini
    await disconnectKafka()

    console.log("Graceful shutdown completed")
    process.exit(0)
  } catch (error) {
    console.error("Error during shutdown:", error)
    process.exit(1)
  }
}

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"))
process.on("SIGINT", () => gracefulShutdown("SIGINT"))

app.listen(Env.APP.PORT, async () => {
  console.log(`App listening on port ${Env.APP.PORT}`)

  await initializeKafkaApp()
})
