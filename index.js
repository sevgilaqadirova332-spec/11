const express = require("express")
const cors = require("cors")
const  productrouter  = require("./routes/todolist.routes")
const usersrouter = require("./routes/user.routes")
require("dotenv").config()

const app = express()
app.use(cors())
app.use(express.json())

app.use(productrouter)
app.use(usersrouter)
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log("server is running:", PORT);
    
})