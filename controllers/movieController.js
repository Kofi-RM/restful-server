const axios = require("axios")
require("dotenv").config()
const apiKey = process.env.OMDB_API_KEY

const getMovieDetails = async ( req, res) => {
 const id = req.params.id;
    console.log(id)
        console.log(apiKey)
        console.log(`http://www.omdbapi.com/?i=${id}&apikey=${apiKey}`)
    try {

       
        
const apiCall = await axios(`http://www.omdbapi.com/?i=${id}&apikey=${apiKey}`)


const data = apiCall.data;
console.log(data)
res.json(data)
    } catch {
        res.sendStatus(500)
        // res.send({error: "Id not found"})
    }
}

const searchMovie = async (req,res) => {
    const title = req.query.title;
console.log(title)
 if (!title) {
    return res.status(400).json({
        error: "Title query parameter is required"
    });
}
    const apiCall = await axios(`http://www.omdbapi.com/?s=${title}&apikey=${apiKey}`)

    const data = apiCall.data;
    console.log(data)
    res.json(data)
}
module.exports = {getMovieDetails, searchMovie}