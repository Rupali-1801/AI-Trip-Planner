import { chat } from "@/service/AIModel";

export const generateTripAI = async (prompt) => {
  try {
    const text = await chat(prompt);

    if (!text) throw new Error("Empty response from AI");

    // 🔥 STEP 1: AI response ko saaf karein (Markdown hatayein)
    // Kai baar AI JSON ko ```json { ... } ``` ke andar bhejta hai
    let cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();

    // 🔥 STEP 2: Extract JSON using Regex (Sirf curly braces ke beech ka part)
    const match = cleanText.match(/\{[\s\S]*\}/);

    if (!match) {
      console.error("RAW AI RESPONSE:", text);
      throw new Error("No valid JSON found in AI response");
    }

    let jsonString = match[0];

    // 🔥 STEP 3: Fix common JSON formatting issues (Trailing commas)
    jsonString = jsonString
      .replace(/,\s*}/g, "}")
      .replace(/,\s*]/g, "]");

    // 🔥 STEP 4: Parse & Return
    try {
      const parsedData = JSON.parse(jsonString);
      return parsedData;
    } catch (parseError) {
      console.error("JSON Parse Error Details:", parseError);
      throw new Error("AI generated invalid JSON format. Please try again.");
    }

  } catch (err) {
    console.error("AI Generation Error:", err);

    // ❗ 429 Quota Error Handling (Ye aapke liye sabse zaroori hai)
    if (err.message?.includes("429") || err.message?.includes("quota")) {
        throw new Error("Google AI limit reached. Please wait 15-30 seconds and try again.");
    }

    throw new Error(
      err.message || "Failed to generate valid trip data from AI"
    );
  }
};