const express = require("express");
const app = express();
const main = require("./aichat");

app.use(express.json());

const chattingHistroy = {};

app.post("/chat", async (req, res) => {
  // const msg = typeof req.body === 'string'
  //     ? req.body
  //     : req.body?.message ?? req.body?.msg ?? req.body?.text

  // if (typeof msg !== 'string' || msg.trim() === '') {
  //     return res.status(400).json({ error: 'message must be a non-empty string' })
  // }

  // try {
  //     const answer = await main(msg)
  //     res.json({ answer })
  // } catch (error) {
  //     console.error(error)
  //     res.status(500).json({ error: 'Unable to generate a response' })
  // }

  try {
    const { id, msg } = req.body;

    if (!id || !msg) {
      return res
        .status(400)
        .json({ error: "Both 'id' and 'msg' are required." });
    }
    if (!chattingHistroy[id]) {
      chattingHistroy[id] = [];
    }

    const History = chattingHistroy[id];
    const promptmessage = [
      ...History,
      {
        role: "user",
        parts: [{ text: msg }],
      },
    ];
    const answer = await main(promptmessage);

    History.push({ role: "user", parts: [{ text: msg }] });
    History.push({ role: "model", parts: [{ text: answer }] });
    res.send(answer);
  } catch (error) {
    console.error(error);
    res.status(500).send(error.message);
  }
});

app.listen(3000, () => {
  console.log("Listen at port 3000");
});
