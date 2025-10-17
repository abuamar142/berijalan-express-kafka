import { MessageHandler } from "@/configs/kafka.config"
import { btcClient } from "@/prisma/clients"
import { IUserAuthLog } from "@interfaces/kafka.interface"

const VALID_ACTIONS = [
  "USER_REGISTER",
  "USER_LOGIN",
  "USER_LOGOUT",
  "PASSWORD_RESET_EMAIL_SENT",
  "PASSWORD_RESET_COMPLETED",
  "USER_PASSWORD_CHANGED",
  "USER_PROFILE_VIEWED",
  "USER_PROFILE_UPDATED",
] as const

type ValidAction = (typeof VALID_ACTIONS)[number]

export const handleUserAuthLog: MessageHandler = async ({ topic: _topic, partition, message, heartbeat }) => {
  const key = message.key?.toString()
  const value = message.value?.toString()

  if (!value) {
    console.log("Empty message received on user_auth_log topic")
    return
  }

  try {
    const logData: IUserAuthLog = JSON.parse(value)

    console.log(`-- Received user auth log (partition: ${partition})`)
    console.log(`   User ID: ${logData.user_id}`)
    console.log(`   Action: ${logData.action}`)
    console.log(`   Key: ${key}`)

    if (!logData.user_id) {
      console.error("Missing required field: user_id")
      return
    }

    if (!logData.action) {
      console.error("Missing required field: action")
      return
    }

    if (!VALID_ACTIONS.includes(logData.action as ValidAction)) {
      console.warn(`Unknown action type: ${logData.action}`)
    }

    await processUserAuthLog(logData)

    await heartbeat()

    console.log(`User auth log processed successfully - ${logData.action}`)
  } catch (error) {
    console.error("Error processing user auth log:", error)

    if (error instanceof SyntaxError) {
      console.error("   Invalid JSON format, skipping message")
      await heartbeat()
    } else {
      throw error
    }
  }
}

async function processUserAuthLog(logData: IUserAuthLog): Promise<void> {
  try {
    const userExists = await btcClient.mst_user.findUnique({
      where: { id: logData.user_id },
      select: { id: true, username: true },
    })

    if (!userExists) {
      console.warn(`User not found: ${logData.user_id}, but logging anyway`)
    } else {
      console.log(`Username: ${userExists.username}`)
    }

    await btcClient.mst_log_user.create({
      data: {
        user_id: logData.user_id,
        action: logData.action,
        description: logData.description || null,
        created_at: logData.timestamp ? new Date(logData.timestamp) : new Date(),
      },
    })

    console.log(`Stored in database: mst_log_user`)

    await routeActionHandler(logData)
  } catch (error) {
    console.error("Failed to store user auth log in database:", error)
    throw error
    // Re-throw to trigger Kafka retry
  }
}

async function routeActionHandler(logData: IUserAuthLog): Promise<void> {
  switch (logData.action) {
    case "USER_REGISTER":
      await handleUserRegister(logData)
      break

    case "USER_LOGIN":
      await handleUserLogin(logData)
      break

    case "USER_LOGOUT":
      await handleUserLogout(logData)
      break

    case "PASSWORD_RESET_EMAIL_SENT":
      await handlePasswordResetEmailSent(logData)
      break

    case "PASSWORD_RESET_COMPLETED":
      await handlePasswordResetCompleted(logData)
      break

    case "USER_PASSWORD_CHANGED":
      await handleUserPasswordChanged(logData)
      break

    case "USER_PROFILE_VIEWED":
      await handleUserProfileViewed(logData)
      break

    case "USER_PROFILE_UPDATED":
      await handleUserProfileUpdated(logData)
      break

    default:
      console.log(`No specific handler for action: ${logData.action}`)
  }
}

async function handleUserRegister(logData: IUserAuthLog): Promise<void> {
  console.log(`New user registration logged`)
}

async function handleUserLogin(logData: IUserAuthLog): Promise<void> {
  console.log(`User login logged`)
}

async function handleUserLogout(logData: IUserAuthLog): Promise<void> {
  console.log(`User logout logged`)
}

async function handlePasswordResetEmailSent(logData: IUserAuthLog): Promise<void> {
  console.log(`Password reset email sent logged`)
}

async function handlePasswordResetCompleted(logData: IUserAuthLog): Promise<void> {
  console.log(`Password reset completed logged`)
}

async function handleUserPasswordChanged(logData: IUserAuthLog): Promise<void> {
  console.log(`User password changed logged`)
}

async function handleUserProfileViewed(logData: IUserAuthLog): Promise<void> {
  console.log(`User profile viewed logged`)
}

async function handleUserProfileUpdated(logData: IUserAuthLog): Promise<void> {
  console.log(`User profile updated logged`)
}
