import { Consumer, ConsumerSubscribeTopics, EachMessagePayload, Kafka, KafkaMessage } from "kafkajs"
import { Env } from "./env.config"
import { TKafkaTopics } from "@interfaces/kafka.interface"
import { handleAllMessages } from "@consumers/message-handlers"

let kafka: Kafka | null = null
let consumer: Consumer | null = null

export const isKafkaEnabled = (): boolean => {
  return Env.KAFKA.ENABLED === true
}

const initializeKafka = (): Kafka => {
  if (!kafka) {
    const brokers = Env.KAFKA.BROKERS.map((broker) => broker.trim())

    kafka = new Kafka({
      clientId: Env.KAFKA.CLIENT_ID,
      brokers: brokers,
      retry: {
        initialRetryTime: 100,
        retries: 8,
      },
    })
  }
  return kafka
}

export const connectKafkaConsumer = async (groupId: string): Promise<void> => {
  if (!isKafkaEnabled()) {
    console.log("Kafka is disabled. Skipping consumer connection.")
    return
  }

  try {
    const kafkaInstance = initializeKafka()
    consumer = kafkaInstance.consumer({ groupId })
    await consumer.connect()
    console.log(`Kafka consumer connected successfully (group: ${groupId})`)
  } catch (error) {
    console.error("Failed to connect Kafka consumer:", error)
    throw error
  }
}

export const disconnectKafkaConsumer = async (): Promise<void> => {
  if (!consumer) {
    return
  }

  try {
    await consumer.disconnect()
    console.log("Kafka consumer disconnected")
  } catch (error) {
    console.error("Failed to disconnect Kafka consumer:", error)
  }
}

export const subscribeToTopics = async (topics: TKafkaTopics[] | ConsumerSubscribeTopics): Promise<void> => {
  if (!isKafkaEnabled()) {
    console.log("Kafka is disabled. Skipping topic subscription.")
    return
  }

  if (!consumer) {
    throw new Error("Kafka consumer is not connected. Call connectKafkaConsumer() first.")
  }

  try {
    if (Array.isArray(topics)) {
      await consumer.subscribe({
        topics: topics,
        fromBeginning: false,
      })
      console.log(`Subscribed to topics: ${topics.join(", ")}`)
    } else {
      await consumer.subscribe(topics)
      console.log(`Subscribed to topics with custom config`)
    }
  } catch (error) {
    console.error("Failed to subscribe to topics:", error)
    throw error
  }
}

export type MessageHandler = (payload: {
  topic: TKafkaTopics
  partition: number
  message: KafkaMessage
  heartbeat: () => Promise<void>
}) => Promise<void>

export const startConsuming = async (messageHandler: MessageHandler): Promise<void> => {
  if (!isKafkaEnabled()) {
    console.log("Kafka is disabled. Skipping message consumption.")
    return
  }

  if (!consumer) {
    throw new Error("Kafka consumer is not connected. Call connectKafkaConsumer() first.")
  }

  try {
    await consumer.run({
      eachMessage: async (payload: EachMessagePayload) => {
        const { partition, message, heartbeat } = payload
        const topic = payload.topic as TKafkaTopics

        try {
          console.log(`Received message from topic "${topic}" (partition: ${partition})`)
          await messageHandler({ topic, partition, message, heartbeat })
        } catch (error) {
          console.error(`Error processing message from topic "${topic}":`, error)
        }
      },
    })
    console.log("Kafka consumer started and listening for messages...")
  } catch (error) {
    console.error("Failed to start consuming messages:", error)
    throw error
  }
}

export const pauseConsumer = async (topics?: TKafkaTopics[]): Promise<void> => {
  if (!consumer) {
    throw new Error("Kafka consumer is not connected.")
  }

  try {
    if (topics && topics.length > 0) {
      const topicPartitions = topics.map((topic) => ({ topic }))
      consumer.pause(topicPartitions)
      console.log(`Consumer paused for topics: ${topics.join(", ")}`)
    } else {
      consumer.pause([])
      console.log("Consumer paused for all topics")
    }
  } catch (error) {
    console.error("Failed to pause consumer:", error)
    throw error
  }
}

export const resumeConsumer = async (topics?: TKafkaTopics[]): Promise<void> => {
  if (!consumer) {
    throw new Error("Kafka consumer is not connected.")
  }

  try {
    if (topics && topics.length > 0) {
      const topicPartitions = topics.map((topic) => ({ topic }))
      consumer.resume(topicPartitions)
      console.log(`Consumer resumed for topics: ${topics.join(", ")}`)
    } else {
      consumer.resume([])
      console.log("Consumer resumed for all topics")
    }
  } catch (error) {
    console.error("Failed to resume consumer:", error)
    throw error
  }
}

export const commitOffsets = async (
  topicPartitions?: Array<{
    topic: TKafkaTopics
    partition: number
    offset: string
  }>,
): Promise<void> => {
  if (!consumer) {
    throw new Error("Kafka consumer is not connected.")
  }

  try {
    if (topicPartitions) {
      await consumer.commitOffsets(topicPartitions)
      console.log("Offsets committed successfully")
    }
  } catch (error) {
    console.error("Failed to commit offsets:", error)
    throw error
  }
}

export const getKafkaConsumer = (): Consumer | null => {
  return consumer
}

export const getKafka = (): Kafka | null => {
  return kafka
}

export const disconnectKafka = async (): Promise<void> => {
  await disconnectKafkaConsumer()
  kafka = null
  console.log("Kafka client disconnected")
}

export const initializeKafkaApp = async () => {
  if (!isKafkaEnabled()) {
    console.log("Kafka is disabled")
    return
  }

  try {
    await connectKafkaConsumer(Env.KAFKA.CONSUMER_GROUP_ID)
    await subscribeToTopics(["user_auth_log"])
    await startConsuming(handleAllMessages)

    console.log("Kafka initialization completed")
  } catch (error) {
    console.error("Kafka initialization failed:", error)
  }
}
