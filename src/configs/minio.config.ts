import { handleError } from "@/utils/error.util"
import { Client } from "minio"
import { Env } from "./env.config"

const storageClient = new Client({
  endPoint: Env.OSS.ENDPOINT,
  accessKey: Env.OSS.KEY.ACCESS,
  secretKey: Env.OSS.KEY.SECRET,
  port: Env.OSS.PORT,
  useSSL: true,
})

export const ensureMinioBucketExists = async () => {
  try {
    const exists = await storageClient.bucketExists(Env.OSS.BUCKETNAME).catch((e) => {
      console.log("e", e)
    })

    if (!exists) {
      await storageClient.makeBucket(Env.OSS.BUCKETNAME)
      console.log(`MinIO bucket '${Env.OSS.BUCKETNAME}' created successfully.`)
    } else {
      console.log(`MinIO bucket '${Env.OSS.BUCKETNAME}' already exists.`)
    }
  } catch (error) {
    console.error("Kesalahan saat memastikan bucket MinIO:", error)
    handleError({ message: "Gagal menginisialisasi layanan penyimpanan file.", status_code: 500 })
  }
}

export default storageClient
