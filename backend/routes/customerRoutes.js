import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { addCustomer, deleteCustomer, getAllCustomers, updateCustomer } from "../controllers/customerController.js";

const customerRouter = express.Router()

customerRouter.post("/",authMiddleware,addCustomer)
customerRouter.get("/", authMiddleware,getAllCustomers)
customerRouter.patch("/:id",authMiddleware,updateCustomer)
customerRouter.delete("/:id",authMiddleware,deleteCustomer)

export default customerRouter;