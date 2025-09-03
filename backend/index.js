import express from "express"
import dotenv from "dotenv"
import connect from "./connectDB.js"
import cors from "cors"
import authRouter from "./routes/authRoutes.js"
import customerRouter from "./routes/customerRoutes.js"

dotenv.config()
const app = express()
app.use(express.json())
app.use(cors())

app.use('/auth',authRouter)
app.use('/customer',customerRouter)


connect();

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`)

})