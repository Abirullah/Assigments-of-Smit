import mongoose from "mongoose";
export const DbConnected = async ()=>{
    try{
        const connect = await mongoose.connect(process.env.MONGOSE_URL)
        if (connect){
            console.log("data base connect secessfully");
            
        }
    }
    catch(error){
        console.log(error.message);
        
    }
}