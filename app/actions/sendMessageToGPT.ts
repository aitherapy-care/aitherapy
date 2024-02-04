"use server";
import openAI from "@lib/openai";

export default async function sendMessageToGPT(formData: FormData) {
  const completion = await openAI.chat.completions.create({
    messages: [
      {
        role: "user",
        content: formData.get("message") as string,
      },
    ],
    model: "gpt-3.5-turbo",
    n: 1,
  });

  return completion.choices[0].message.content;
}
