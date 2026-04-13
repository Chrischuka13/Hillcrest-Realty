require("dotenv").config()
const express = require("express")
const app = express()
const cors = require('cors');
const cookieParser = require("cookie-parser")
const PORT = process.env.PORT || 4000
const mongoose = require("mongoose")
const user = require("./routes/formRoute")


const allowedOrigins = [
  "http://localhost:5173",
  "https://hillcrest-xgu2.vercel.app"
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));
app.use(express.json())
app.use(cookieParser());
app.use("/", user)
app.get('/', (req, res)=>{
    res.send('Server running')
})

const startServer = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        app.listen(PORT, ()=>{
            console.log(`server is on port ${PORT}`);
            
        })
    } catch (error) {
        console.log(error);
        
    }
}
startServer()