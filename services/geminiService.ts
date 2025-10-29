
import { GoogleGenAI, Type } from "@google/genai";
import { Project } from "../types";

// Note: API_KEY is handled by the execution environment.
// Do not add it here.
if (!process.env.API_KEY) {
    // In a real app, you'd want to handle this more gracefully.
    // For this environment, we'll throw an error if the key is missing.
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const projectSchema = {
    type: Type.OBJECT,
    properties: {
        title: {
            type: Type.STRING,
            description: "A catchy and descriptive title for the project.",
        },
        description: {
            type: Type.STRING,
            description: "A detailed, one-paragraph description of the project, its features, and its purpose.",
        },
        category: {
            type: Type.STRING,
            description: "The project category. Must be one of: 'Web', 'AI/ML', 'App', or 'IoT'.",
        },
        techStack: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "An array of key technologies, libraries, or frameworks used (e.g., ['React', 'Node.js', 'Python']).",
        },
        price: {
            type: Type.NUMBER,
            description: "A suggested price for the project, between 50 and 1000.",
        },
    },
    required: ["title", "description", "category", "techStack", "price"],
};

export const generateProjectIdeas = async (prompt: string): Promise<Omit<Project, 'id' | 'imageUrl' | 'sellerId' | 'rating' | 'sales' | 'demoLink'>[]> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Based on the following user request, generate two distinct project ideas that could be sold on a project marketplace.
            
            User Request: "${prompt}"
            
            For each idea, provide a title, description, category, a list of technologies for the tech stack, and a price. Adhere to the provided JSON schema.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: projectSchema
                },
            },
        });

        const jsonText = response.text.trim();
        const generatedIdeas = JSON.parse(jsonText);
        
        if (!Array.isArray(generatedIdeas)) {
            throw new Error("AI response was not in the expected array format.");
        }

        return generatedIdeas;

    } catch (error) {
        console.error("Error generating project ideas with Gemini:", error);
        if (error instanceof Error && error.message.includes("API key not valid")) {
             throw new Error("The configured API key is invalid. Please check your credentials.");
        }
        throw new Error("Failed to generate project ideas. The AI service may be temporarily unavailable.");
    }
};
