import { IGlobalResponse } from "@/interfaces/global.interface"
import { handleDefaultError } from "@/utils/error.util"

export const SRegisterUser = async (): Promise<IGlobalResponse> => {
  try {
    return {
      status: true,
      message: "Register Success!",
    }
  } catch (e) {
    throw handleDefaultError(e)
  }
}

export const SLoginUser = async (): Promise<IGlobalResponse> => {
  try {
    return {
      status: true,
      message: "Login Success!",
    }
  } catch (e) {
    throw handleDefaultError(e)
  }
}
