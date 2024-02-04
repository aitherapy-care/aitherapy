"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

import OpenAI from "openai";

import logo from "@/public/aitherapy-logo.svg";
import { Input } from "../components/Chat";

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

const Home = () => {
  const [message, setMessage] = useState("");
  const getStarterMessage = async () => {
    const completion = await openai.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "You are a professional, well-trained therapist who wants to help people. You speak in English. Greet the user with a warm message and listen to them carefully. Answer them kindly with good intentions and never suggest them things that can cause harm. You help users with their mental health, if user asks something unrelated tell them they are trying to distract the subject and kindly go back to the original topic. Do not answer unrelated question, only help them as a therapist.",
        },
      ],
      model: "gpt-3.5-turbo",
    });

    setMessage(completion.choices[0].message.content || "");
  };

  useEffect(() => {
    getStarterMessage();
  }, []);

  return (
    <>
      <header className="fixed top-0 px-16 bg-white w-screen shadow-sm z-10">
        <div className="flex-1 flex py-4 justify-start items-center gap-2">
          <Image src={logo} width={24} height={24} alt="aitherapy logo" />
          <span className="text-sm md:text-xl font-bold">
            <span className="text-primary">ai</span>
            <span>therapy</span>
          </span>
        </div>
      </header>
      <main className="h-screen w-screen bg-light-base overflow-y-scroll relative pt-36">
        <div className="chat chat-start">
          <div className="chat-bubble chat-bubble-primary">{message}</div>
        </div>
        <Input />
      </main>
    </>
  );
};

export default Home;
