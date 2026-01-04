import mongoose from "mongoose";
const mongo_URL="mongodb+srv://230843_db_user:uLIZoDck1BMLVyuj@cluster0.ffkm64m.mongodb.net/"

const mongoConnection =()=>{
    try {
        const connection = mongoose.connect(mongo_URL);
        console.log("Database Connected")
    } catch (error) {
        console.log("Error in db")
        // console.log("error")
    }
}

export default mongoConnection;