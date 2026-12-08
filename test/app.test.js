// import { test } from "node:test"
// import assert from "node:assert"
// import { app } from "../app.js"

// test("GET / returns hello message", async () => {
//   const server = app.listen(0)
//   const { port } = server.address()

//   const res = await fetch(`http://localhost:${port}/`)
//   const body = await res.json()

//   assert.strictEqual(res.status, 200)
//   assert.strictEqual(body.msg, "Hello World from the server!")

//   server.close()
// })


import { test } from "node:test"
import assert from "node:assert/strict"
import { app } from "../app.js"

test("GET / returns hello message", async () => {
  const server = app.listen(0)

  try {
    const { port } = server.address()

    const res = await fetch(`http://127.0.0.1:${port}/`)
    const body = await res.json()

    assert.strictEqual(res.status, 200)
    assert.strictEqual(
      body.msg,
      "Hello World from break-test branch!!"
    )
  } finally {
    await new Promise((resolve, reject) => {
      server.close(error => {
        if (error) reject(error)
        else resolve()
      })
    })
  }
})
