import axios from "axios";

export const askAI = async (question) => {
  const response = await axios.post(
    `https://api.groq.com/openai/v1/chat/completions`,
    {
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: `Answer the following question with only the answer, no explanation: ${question}` }]
    },
    {
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      }
    }
  );

  return response.data.choices[0].message.content;
};
