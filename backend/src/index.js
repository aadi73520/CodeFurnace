const express = require('express');

const cors = require('cors'); 

const app=express();
require('dotenv').config();
const main = require('./config/db');
const cookieParser = require('cookie-parser');

const authRouter = require('./routes/userAuth');

const redisClient = require('./config/redis');

const problemRouter = require("./routes/problemCreator");
const submitRouter = require('./routes/submit');

// Day-20
const aiRouter = require('./routes/aiChatting');

// Day-23
const videoRouter = require('./routes/videoCreator');



app.use(cors({
  origin: 'http://localhost:5173',//mera frontend ies wale ip pe hn (if agar koi bhi host mere backend ko access kar sakta hn to aap * ka use kar sakte hn )
  credentials: true,
}));

 
app.use(express.json());//which ever comes through req.body is JSON format -> by using this line we can convert JSON to JS object
app.use(cookieParser());

app.use('/user',authRouter);
app.use('/problem',problemRouter);
app.use('/submission',submitRouter);

// Day-20
app.use('/ai',aiRouter);


// Day-23
app.use('/video',videoRouter);






// redis and mongodb both connected

const InitlizeConnection = async ()=>{
        try{
                await Promise.all([redisClient.connect(),main()]);
                console.log("Connected to Redis");
                console.log("Connected to DB");
                app.listen(process.env.PORT,()=>{
                        console.log("Server listening at port number: "+ process.env.PORT);
                })
        }
        catch(err){
                console.log("Error: "+err);
        }
}
InitlizeConnection();


// main()
// .then(async ()=>{
//         console.log("Connected to DB")
//         app.listen(process.env.PORT,()=>{
//                 console.log("Server listening at port number: "+ process.env.PORT);
//         })
// })
// .catch(err => console.log("Error Occured: "+ err));
