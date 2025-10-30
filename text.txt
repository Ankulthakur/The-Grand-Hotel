const mongoose = require("mongose");

const mongoURL = "mongodb+srv://ankulprasad2728_db_user:<db_password>@cluster0.vh8ndwy.mongodb.net/";

mongoose.connect(mongoURL,{useUnifiedTopology : true , usenewUrlparser :true});

var connection = mongoose.connection

connection.on('err', ()=>{
    console.log("mongo db connectin faild");
    
})
connection.on('connected',()=>{
    console.log('mongo db connection successfully');
    
})

module.exports = mongoose