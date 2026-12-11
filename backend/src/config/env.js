import { configDotenv } from "dotenv";

configDotenv();

const envVariable = {
    port: process.env.PORT,
    MONGO_URI: process.env.MONGO_URI
}

export default envVariable