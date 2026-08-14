import express from "express";
import {deleteTodo, GetMyTodo, todoCreate, Update} from "../controller/todo.controller.js";


const todoRoute = express.Router()

todoRoute.post("/create", todoCreate)


todoRoute.put("/update/:id", Update)

todoRoute.get("/fetch", GetMyTodo)


todoRoute.delete("/delete/:id", deleteTodo)


// authRoute.post("/login")


export default todoRoute