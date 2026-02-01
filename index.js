require("dotenv").config()
const express = require("express")
const app = express()
const cors = require('cors');
const PORT = process.env.PORT || 4000
const mongoose = require("mongoose")
const user = require("./routes/formRoute")


app.use(cors())
app.use(express.json())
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