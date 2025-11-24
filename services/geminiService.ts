import { GoogleGenAI } from "@google/genai";
import { GLOBAL_STYLE_PROMPT } from '../constants';

const API_KEY = process.env.API_KEY || '';

// Initialize the client
const ai = new GoogleGenAI({ apiKey: API_KEY });

// Helper to remove data prefix if present for API usage if needed, 
// though standard base64 strings often work directly or need stripping depending on SDK version nuances.
// For @google/genai, we pass the raw base64 data string usually.
const stripBase64Prefix = (base64: string) => {
  return base64.replace(/^data:image\/(png|jpeg|jpg);base64,/, '');
};

export const generateSceneImage = async (sceneDescription: string): Promise<string> => {
  if (!API_KEY) throw new Error("API Key not found");

  const prompt = `${GLOBAL_STYLE_PROMPT}\n\nSpecific Scene: ${sceneDescription}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: [
        {
          text: prompt
        }
      ],
      config: {
        // No systemInstruction for image models usually, putting style in prompt
      }
    });

    // Extract image
    const part = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
    if (part && part.inlineData && part.inlineData.data) {
        return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
    }
    
    throw new Error("No image generated");
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};

export const editSceneImage = async (currentImageBase64: string, editInstruction: string): Promise<string> => {
    if (!API_KEY) throw new Error("API Key not found");
  
    const cleanBase64 = stripBase64Prefix(currentImageBase64);
  
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                {
                    text: editInstruction
                },
                {
                    inlineData: {
                        mimeType: 'image/png',
                        data: cleanBase64
                    }
                }
            ]
        }
      });
  
      // Extract image
      const part = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
      if (part && part.inlineData && part.inlineData.data) {
          return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
      }
      
      throw new Error("No edited image generated");
    } catch (error) {
      console.error("Gemini Edit Error:", error);
      throw error;
    }
  };