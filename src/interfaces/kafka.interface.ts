export type TKafkaTopics = "user_auth_log"

export interface IUserAuthLog {
  user_id: string
  action: string
  description?: string
  timestamp?: string
}
