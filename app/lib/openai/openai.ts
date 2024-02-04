import OpenAI from "openai";

const openaiAPIKey = process.env.OPENAI_API_KEY;

const openAI = new OpenAI({
  apiKey: openaiAPIKey,
});

export default openAI;
