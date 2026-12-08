import express from "express"

export const app = express()

app.get("/", (req, res) => {
  return res.json({ msg: "Hello World from the server!" })
})

app.get("/health", (req, res) => {
  return res.json({ status: "ok" })
})