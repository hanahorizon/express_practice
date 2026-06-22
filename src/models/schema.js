import mongoose from "mongoose";

const productSchema = mongoose.Schema(

    {
        name: String,
        required: [true, "please enter the name"],

    },
        {
        quantity: Number,
        required: true,
        default: 0,
        
    },

    {
        price: Number,
        required: true,
        default: 0,

    },
    {
        timestamps: true
    }
)

const Product = mongoose.model("Product", productSchema);
export default productSchema;