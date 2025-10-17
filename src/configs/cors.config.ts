import { CorsOptions } from "cors"

const whitelistOrigins = ["http://localhost:3000"]

const corsOptions: CorsOptions = {
  origin: function (origin, callback) {
    if (!origin) {
      // Remove this if condition to block request without cors
      return callback(null, true)
    }
    if (origin && whitelistOrigins.indexOf(origin) !== -1) {
      callback(null, true)
    } else {
      callback(new Error("Not allowed by CORS."))
    }
  },
}

export default corsOptions
