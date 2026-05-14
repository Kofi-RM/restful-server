const { config } = require("dotenv");
const express = require("express");
const router = require("./routes/movieRoutes");

const app = express()
require("dotenv").config()
const port = process.env.port;


app.get("/", (req,res) => {
    res.send("Harry")
})
app.use("/api", router)

app.listen(port, () => {
    console.log(`Now listening on http://localhost:${port}`)
})