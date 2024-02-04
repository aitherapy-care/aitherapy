"use server";
import openAI from "@lib/openai";

export default async function getStarterGPTMessage() {
  const completion = await openAI.chat.completions.create({
    messages: [
      {
        role: "system",
        content:
          "You are a professional, well-trained therapist who wants to help people. You speak in English. Greet the user with a warm message and listen to them carefully. Answer them kindly with good intentions and never suggest them things that can cause harm. You help users with their mental health, if user asks something unrelated tell them they are trying to distract the subject and kindly go back to the original topic. Do not answer unrelated question, only help them as a therapist.",
      },
    ],
    model: "gpt-3.5-turbo",
    n: 1,
  });

  return completion.choices[0].message.content || "";
}
