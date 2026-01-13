import express from 'express';
import cors from 'cors';
import "dotenv/config"; 
import mongoose from 'mongoose';
import chatRouter from './routes/chat.js';
import authRouter from "./routes/auth.js";


const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));


app.use("/api",chatRouter);
app.use("/api/auth", authRouter);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "build")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});



app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`);
    connectDB();
});


const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected");
    }catch(err){
        console.log("Failed to connect to MongoDB" ,err);
    }
}


// app.post("/test",async(req,res)=>{
//    const options ={
//         method:"POST",
//         headers:{
//             "Content-Type": "application/json",
//             "Authorization":` Bearer ${process.env.OPENAI_API_KEY}`
//         },
//         body:JSON.stringify({
//             model : "gpt-4o-mini",
//             messages:[{
//                 role: "user",
//                  content: req.body.message
//             }],
//         })
//    };

//    try{
//      const response = await fetch("https://api.openai.com/v1/chat/completions",options);
//      const data =  await response.json();
//      //console.log(data.choices[0].message.content);
//      res.send(data.choices[0].message.content);
//    }catch(err){
//     console.log(err);
//    }
//});


