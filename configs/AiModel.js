import { GoogleGenerativeAI } from "@google/generative-ai";


const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

// Create model
const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
});

// Config 
const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 64,
    maxOutputTokens: 8192,
    responseMimeType: "application/json",
};

// Export a chat session
export const GenerateCourseLayout_AI = model.startChat({
    generationConfig,
    history: [
        {
            role: "user",
            parts: [{ text: "Generate A Course Tutorial on Following Details" }],
        },
        {
            role: "model",
            parts: [
                {
                    text: `{
            "course": {
              "name": "Example Course",
              "modules": []
            }
          }`,
                },
            ],
        },
    ],
});


export const GenerateChapterContent_AI = model.startChat({
    generationConfig,
    history: [
        {
            role: "user",
            parts: [
                {
                    text: `Explain the concept in Detail on Topic: Python Basic, Chapter: Variables and Data Types, in JSON Format with list of array with field as title, explanation on given chapter in detail, Code Example (Code field in <precode> format) if applicable.`,
                },
            ],
        },
        {
            role: "model",
            parts: [
                {
                    text: `{
  "chapter": "Variables and Data Types",
  "content": [
    {
      "title": "Introduction to Variables",
      "explanation": "Variables are containers used to store data values in Python. They do not need explicit declaration to reserve memory space.",
      "code": "<precode>\\nmessage = 'Hello, World!'\\nprint(message)</precode>"
    },
    {
      "title": "Data Types in Python",
      "explanation": "Python has various built-in data types like int, float, str, bool, list, tuple, dict, etc. Data types are assigned automatically based on the value assigned.",
      "code": "<precode>\\nnumber = 10\\nprice = 19.99\\nname = 'Alice'\\nis_valid = True</precode>"
    }
  ]
}`,
                },
            ],
        },
    ],
});

