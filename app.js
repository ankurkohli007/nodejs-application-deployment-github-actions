import express from "express"

export const app = express()

app.get("/", (req, res) => {
  return res.json({ msg: "Hello World from break-test branch!!" })
})

app.get("/health", (req, res) => {
  return res.json({ status: "ok" })
})