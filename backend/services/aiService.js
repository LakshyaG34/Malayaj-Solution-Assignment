import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

export const analyzeTask = async (description) => {
  try {
    const prompt = `
Analyze the following task description.

Return ONLY valid JSON in this format:
{
  "difficulty": number,
  "category": "string"
}

Difficulty must be between 1-10.

Possible categories:
Coding
Personal
Finance
Health
Education
Work
Other

Task:
${description}
`;

    const result = await model.generateContent(prompt);

    const response = await result.response;

    const text = response.text();

    // remove markdown if Gemini returns ```json
    const cleanedText = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleanedText);
  } catch (error) {
    console.log(error);

    return {
      difficulty: 5,
      category: "Other",
    };
  }
};