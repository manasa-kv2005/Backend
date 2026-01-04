import express from "express";
import { createExpense, deleteData, displayData, singleView, updateData } from "../controller/expenseController.js";

// instance
const router=express.Router();

// routes
// instance.httpMethod('path',handlerFunction)
router.post('/add',createExpense);
router.get('/view',displayData);
router.get('/singleView/:id',singleView);
router.delete('/deleteData/:id',deleteData);
router.put('/updateData/:id',updateData);
export default router;