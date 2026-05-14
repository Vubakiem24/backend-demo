import mongoose, { SchemaType } from "mongoose";
const userSchema = new mongoose.Schema(
    {
        name: String,
        email: {
            type: String,
            require: true,
            unique: true,
        },

        password: {
            type: String,
            require: true,
        },

        role: {
            type: String,
            enum: ["user","admin"],
            default: "user",
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model("User", userSchema);