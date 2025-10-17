import { IReqHeaders } from "../interfaces/session.interface"
import * as http from "http"

declare module "http" {
  export interface IncomingHttpHeaders extends IReqHeaders {}
}
