import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/api/ai-career", async (req, res) => {
  try {
    const formData = req.body;

    const prompt = `
You are an AI career advisor for Pakistani students.
Based on the following student data, provide:
- Recommended Career Path
- Degree Suggestions
- Top Universities in Pakistan
- Short reasoning

Student Information:
${Object.entries(formData)
  .map(([key, value]) => `${key}: ${value}`)
  .join("\n")}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const aiResponse = completion.choices[0].message.content;
    res.json({ aiResponse });
  } catch (error) {
    console.error("Error in AI route:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});
