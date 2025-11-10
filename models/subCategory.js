import mongoose from "mongoose";

const SubCategorySchema=new mongoose.Schema({
    name:{
        type:String,
        default:""
    },
    image:{
        type:String,
        default:""
    },
    category:[
        {
            type:mongoose.Schema.ObjectId,
            ref:"category"
        }
    ]
},{
    timestamps:true
})

const SubCategoryModel=mongoose.model("subCategory",SubCategorySchema)
export default SubCategoryModel;

// https://www.youtube.com/watch?v=sgJlE0utgHU