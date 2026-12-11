import app from "./src/app.js";
import connectToDb from "./src/config/db.js";
import envVariable from "./src/config/env.js";

const serverStart = async () => {
    try {
        await connectToDb()

        app.listen(envVariable.port, () => {
            console.log("Server run ");
        })

    } catch (error) {
        console.log(error);
        throw error
    }
}
serverStart()