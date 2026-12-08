import mongoose  from 'mongoose';
import bcrypt from 'bcryptjs';


const userSchema = new mongoose.Schema({
 name:{
    type:String, 
    required:true, 
    trim:true
 }, 
 email:{
    type:String,
    required:true,
    unique:true,
    lowercase:true,
    trim:true
 }, 
username:{
    type:String,
    required:true,
    unique:true, 
    trim:true
}, 
password:{
    type:String,
    required:true,
    minLength:8
}, 
avatar:{
    type:String, 
    default:""

}, 
bio:{
    type:String,
    default:"", 
    maxLength:150
}, 
bookmarks:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Poll", 

}], 
following:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
}], 

isVerified:{
    type:Boolean,
    default:false
}, 
opt: String, 
otpExpiry: Date,

}, {
    timestamps:true
}); 


// to hash tthe password before saving the user to the database

userSchema.pre("save",  async function(next){
    if(!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10); 
    next(); 

})


// To compare the user password with the saved password 
userSchema.methods.matchPassword = function(plain){
    return bcrypt.compare(plain, this.password);
}; 

export default mongoose.model('User', userSchema);
