import mongoose from "mongoose";
// new keyword, mangose package, scheme property
const userSchema = new mongoose.Schema({
  task: {
    type: String,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  
   isCompleted: {
    type: Boolean,
    default: false,
  },
   
})

export default mongoose.model("user", userSchema) 