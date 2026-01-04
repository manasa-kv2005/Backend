import Expense from "../models/Expense.js";

// CRUD->cCeate,Retrieve,Update,Delete
export const createExpense= async(req,res)=>{
    try {
        const {title,amount,category} =req.body;
        const newExpense =await Expense.create({
             title:title,
            amount:amount,
            category:category
        })
        res.json({
            message:"data inserted successfully",
            success:true
        })

        }
     
    catch (error) {
        console.log(error)
       res.json({
            message:"error",
            success:false
        })
    }
}

export const displayData=async(req,res)=>{
    try {
        const Expensedata=await Expense.find();
        res.json({
        message:"i Got Data",
        success:true,
        data:Expensedata

})
    } catch (error) {
        res.json({
            message:"error",
            success:false
        })
        
    }
}
export const singleView=async(req,res)=>{
    try {
       const id=req.params.id;
       const user =await Expense.findById(id);
       res.json({
            message:"i Got Data",
            success:true,
            data:user
        })
    } catch (error) {
        res.json({
            message:"error",
            success:false,
            
        })
    }
}
export const deleteData=async(req,res)=>{
    try {
       const id=req.params.id;
       const deleteData=await Expense.findByIdAndDelete(id);
        res.json({
            message:"data deleted",
            success:true,
            data:deleteData
        })
    } catch (error) {
        res.json({
            message:"error",
            success:false,
            
        })
        
        
    }
}
export const updateData=async(req,res)=>{
    try {
       const id=req.params.id;
       const {title,amount,category}=req.body;
       const newData=await Expense.findByIdAndUpdate(id,req.body,{new:true});
        res.json({
            message:"data updated successfully",
            success:true,
            data:newData
            
        })
    } catch (error) {
        console.log(error)
        res.json({
            message:"error",
            success:false,
            
        })
    }}