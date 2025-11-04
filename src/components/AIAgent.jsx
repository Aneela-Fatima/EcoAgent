import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AIAgent({ data }) {
  const [analysis, setAnalysis] = useState("Analyzing weather data...");

  useEffect(() => {
    if (!data) return;

    const fetchAIResponse = async () => {
      try {
        const response = await axios.post(
          "https://api.groq.com/openai/v1/chat/completions",
          {
            model: "llama3-8b-8192",
            messages: [
              {
                role: "system",
                content: "You are an environmental AI assistant giving climate and eco advice.",
              },
              {
                role: "user",
                content: `The current weather is ${data.main.temp}°C with humidity ${data.main.humidity}% and wind speed ${data.wind.speed} m/s. Give a short eco-friendly analysis and advice for farmers or citizens.`,
              },
            ],
          },
          {
            headers: {
              Authorization: `Bearer ${import.meta.env.VITE_AI_API_KEY}`,
              "Content-Type": "application/json",
            },
          }
        );

        const message = response.data.choices[0].message.content;
        setAnalysis(message);
      } catch (error) {
        console.error("AI Agent Error:", error);
        setAnalysis("⚠️ Unable to fetch AI analysis right now.");
      }
    };

    fetchAIResponse();
  }, [data]);

  return (
    <div
      style={{
        backgroundColor: "#e6f4ea",
        padding: "20px",
        borderRadius: "15px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        marginTop: "20px",
      }}
    >
      <h2>🤖 EcoAgent AI Insight</h2>
      <p>{analysis}</p>
    </div>
  );
}
