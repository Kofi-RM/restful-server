const express = require("express");
const { getMovieDetails, searchMovie } = require("../controllers/movieController");

const router = express.Router();

router.get("/search", async (req, res) => searchMovie(req,res)  )

router.get("/movies/:id", async (req, res) => getMovieDetails(req,res))

module.exports = router;