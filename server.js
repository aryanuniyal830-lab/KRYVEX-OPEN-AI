require("dotenv").config();

const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("."));

app.post("/api/chat", async (req, res) => {
  try {
    const { query, conversation_id } = req.body;

    if (!query) {
      return res.status(400).json({ error: "Message is required" });
    }

    const response = await fetch(
      `${process.env.DIFY_BASE_URL}/chat-messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.DIFY_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          inputs: {},
          query,
          response_mode: "blocking",
          conversation_id: conversation_id || "",
          user: "kryvex-user"
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Dify API request failed"
      });
    }

    res.json({
      answer: data.answer,
      conversation_id: data.conversation_id
    });
  } catch (error) {
    res.status(500).json({ error: "AI server error" });
  }
});

app.listen(process.env.PORT || 3000);
