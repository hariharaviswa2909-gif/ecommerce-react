const mongoose = require("mongoose");
const product = require("./product");

const orderSchema = new mongoose.Schema(
    {
        user: {
            type:mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        items: [{
            product: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"Product",
            required: true,
        },

        name: {
            type:String,
            required : true,
        },

        price: {
            type: String,
            required:true,
        },


        quantity : {
            type:Number,
            required:true,

        },

    },

],

shippingAddress: {
    address: {
        type: String,
        required : true,
    },

    city : {
        type:String,
        required : true,
    },

    pincode: {
        type: String,
        required : true,
    },
},

totalAmount: {
    type:Number,
    required : true,

},

razorpayOrderId: {
    type: String,
},

razorpayPaymentId: {
    type: String,
},

paymentStatus: {
    type: String,
    enum: ["Pending", "Paid", "Failed"],
    default: "Pending",
},


status: {
    type:String,
    enum: [
        "Pending",
        "Processing",
        "Shipped",
        "Delivered",
        "Cancelled",
    ],
    default :"Pending",
},

    },
    {
        timestamps:true,
    },
);

const Order = mongoose.model("order",  orderSchema);

module.exports = Order;