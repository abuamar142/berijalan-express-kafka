import { MessageHandler } from "@/configs/kafka.config"
import { handleUserAuthLog } from "./user-auth-log.consumer"

export const handleAllMessages: MessageHandler = async (payload) => {
  const { topic } = payload

  switch (topic) {
    case "user_auth_log":
      await handleUserAuthLog(payload)
      break
    default:
      console.log(`No handler for topic: ${topic}`)
  }
}
