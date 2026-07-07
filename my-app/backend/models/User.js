const mongoose=require('mongoose');


const {Schema} = mongoose;
//mongoose contains different function out of which schema os one of them,it is a blueprint creator for MongoDb documents.
//here it is destructured 
//originally it is written as const Schema=mongoose.Schema;



const UserSchema = new Schema({
    name:{
        type:String,
        required:true
    },
    location:{
        type:String,
        required:true
    },
     email:{
        type:String,
        required:true
    },
     password:{
        type:String,
        required:true
    },
    date:{
        type:Date,
        default:Date.now

    }
})

module.exports=mongoose.model('user',UserSchema)
//module.exports = mongoose.model("ModelName", ModelNameSchema);
//ModelName=The name of your table/collection in MongoDB (automatic)
//1️⃣ Take the model name → "User"
//2️⃣ Convert it to lowercase
//3️⃣ Pluralize it
//4️⃣ Create a MongoDB collection name