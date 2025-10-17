export interface ILoginResponseBody extends Partial<IUserData> {
  user_id: string
}

export interface IUserData {
  username: string
  email: string
  role: string
  token: {
    access: string
    refresh: string
  }
}
