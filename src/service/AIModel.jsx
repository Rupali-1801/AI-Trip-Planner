import Groq from "groq-sdk";

// Groq initialize karein
const groq = new Groq({ 
    apiKey: import.meta.env.VITE_GROQ_API_KEY, 
    dangerouslyAllowBrowser: true 
});

export const chat = async (prompt) => {
  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      // Llama 3 70B kaafi powerful model hai aur free tier mein accha chalta hai
      model: "llama-3.3-70b-versatile",
    });

    const responseText = chatCompletion.choices[0]?.message?.content || "";

    if (!responseText) throw new Error("Empty response from Groq AI");

    return responseText;

  } catch (error) {
    console.error("Groq AI Error:", error);
    // User-friendly error message
    if (error.status === 429) {
        throw new Error("Rate limit exceeded. Please wait a moment.");
    }
    throw new Error("Failed to connect to AI service.");
  }
};