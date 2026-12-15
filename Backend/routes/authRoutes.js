import express from "express"
import  { signUp ,logIn, logOut } from "../controllers/authControllers.js";
const authRouter = express.Router();

authRouter.post("/signup" , signUp);
authRouter.post("/login", logIn);
authRouter.get("/logOut", logOut);

export default authRouter;