// import Express.js framework
import express from "express"

// create an instance of express application
const app = express()
// define the port number for the server to listen on
const PORT = process.env.PORT ?? 8080

// define a route for the root URL ("/") that responds with a JSON message (Create a GET API endpoint)
app.get("/", (req, res) => {
  return res.json({msg: 'Hello World from the server!'})
})


// start the server and listen on the defined port
app.listen(PORT, () => {
    console.log(`server is running up on PORT ${PORT}`)
})