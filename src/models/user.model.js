import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    email: {
        type:String,
        required:[true,"Email is required"],
        unique:true,
        trim:true,
        lowercase:true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,"Please fill a valid email address"],
    },
    name:{
        type:String,
        required:[true,"Name is required"],
        
    },
    password:{
        type:String,
        required:[true,"password is required"],
        minLength:[6,"Password must be at least 6 characters long"],
        select:false
    }

},{timestamps: true});

userSchema.pre("save",async function (next) {
    if (!this.isModified("password")) {
        return next()
    }
    const hash = await bcrypt.hash(this.password,10);
    this.password = hash;
    return next()
})
userSchema.methods.comparePassword = async function (password){
    return await bcrypt.compare(password, this.password)
}

const userModel = mongoose.model("User", userSchema);
export default userModel;
