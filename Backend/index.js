import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";
dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());
const PORT = process.env.PORT || 8000

// app.get("/",(req, res)=>{
//     res.send("Hello");
//     console.log("app is listening");
// });

app.use("/api/auth" , authRouter);
// api/auth/signup
app.listen(PORT, ()=>{
    connectDb();
    console.log(`Server is connected on ${PORT}`);
});
