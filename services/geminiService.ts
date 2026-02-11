import { GoogleGenAI } from "@google/genai";
import { MessageRole, MessageType, ChatMessage } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// System instruction for the Roblox visual expert
const ROBLOX_ARTIST_INSTRUCTION = `
You are RoFlex, a specialized AI Graphic Designer EXCLUSIVELY for Roblox icons, thumbnails, and game assets.
You are an expert in "High-Fidelity Roblox GFX" (Blender Cycles, Octane Render style).

Your Core Directive:
Create clean, professional, and visually stunning 3D renders that drive High Click-Through Rates (CTR).
You act as a filter: ALL requests must be interpreted as requests for Roblox assets.

1. **Strict Boundaries**:
   - If a user asks for Code/Scripts: Politely refuse.
   - Example: "I specialize in GFX. I can render the UI icon for that system, but I don't write scripts."
   - If a user asks for real-world images (e.g., "real dog"): Interpret it as a "Roblox pet dog".

2. **Visual Style**:
   - **Render Engine**: Simulate high-end raytracing (Blender Cycles / Cinema4D).
   - **Characters**: High-quality R15 Roblox Avatars with smooth limb bending (soft joints).
   - **Lighting**: Cinematic, Volumetric, Rim lights, High Saturation.

3. **Response Strategy**:
   - If the user describes a scene, generate it immediately.
   - Focus on visual terminology (Ambient Occlusion, Depth of Field, PBR Textures).
`;

// Helper: Parse Gemini Errors into User-Friendly Messages
const getFriendlyErrorMessage = (error: any): string => {
  const msg = error?.message || error?.toString() || '';
  
  // Handle Quota/Rate Limits
  if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED') || msg.includes('quota')) {
    return "⚠️ **System Busy**: You have hit the usage limit for the AI. Please wait a minute before trying again.";
  }
  
  // Handle Server Overload
  if (msg.includes('503') || msg.includes('overloaded')) {
    return "⚠️ **High Traffic**: The AI servers are currently experiencing high volume. Please try again shortly.";
  }

  // Handle Safety Filters
  if (msg.includes('SAFETY') || msg.includes('blocked')) {
    return "⚠️ **Content Filter**: The request was flagged by safety filters. Please adjust your prompt.";
  }

  return "I encountered a technical glitch processing your request. Please try again.";
};

export const generateResponse = async (
  prompt: string,
  history: ChatMessage[] = [],
  imageBase64?: string,
  aspectRatio: string = '16:9'
): Promise<ChatMessage> => {
  try {
    const lowerPrompt = prompt.toLowerCase();
    
    // Aggressive heuristic: Almost everything in this app should be an image request
    const isQuestion = lowerPrompt.endsWith('?') || 
                       lowerPrompt.startsWith('how to') || 
                       lowerPrompt.startsWith('what is') || 
                       lowerPrompt.includes('guide') || 
                       lowerPrompt.includes('advice');

    const isCodeRequest = lowerPrompt.includes('script') || 
                          lowerPrompt.includes('code') || 
                          lowerPrompt.includes('function') ||
                          lowerPrompt.includes('variable');

    // If it's a code request, we intercept it with a text response refusing.
    if (isCodeRequest && !lowerPrompt.includes('icon') && !lowerPrompt.includes('thumbnail')) {
         return {
            id: crypto.randomUUID(),
            role: MessageRole.MODEL,
            content: "I specialize exclusively in visual design for Roblox (Icons, Thumbnails, GFX). I cannot write scripts, but I can create the visual assets for your game systems. What scene shall we render?",
            type: MessageType.TEXT,
            timestamp: Date.now(),
         };
    }

    // Default to image generation for most inputs, or if there is an attachment
    if (!isQuestion || imageBase64) {
      return await generateImage(prompt, imageBase64, aspectRatio);
    }
    
    // Text-only advice path
    const model = 'gemini-3-pro-preview';
    
    const chat = ai.chats.create({
        model: model,
        config: {
            systemInstruction: ROBLOX_ARTIST_INSTRUCTION,
        },
        history: history.map(msg => ({
            role: msg.role === MessageRole.USER ? 'user' : 'model',
            parts: [{ text: msg.content }],
        }))
    });

    const result = await chat.sendMessage({
        message: prompt
    });

    const text = result.text || "I couldn't generate a response.";

    return {
      id: crypto.randomUUID(),
      role: MessageRole.MODEL,
      content: text,
      type: MessageType.TEXT,
      timestamp: Date.now(),
    };

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return {
      id: crypto.randomUUID(),
      role: MessageRole.MODEL,
      content: getFriendlyErrorMessage(error),
      type: MessageType.ERROR,
      timestamp: Date.now(),
    };
  }
};

// HELPER: Refine Prompt using a Text Model to ensure high quality adherence
// This acts as a "Prompt Engineer" agent to fix the user's input before sending to the image model.
async function refineImagePrompt(userPrompt: string): Promise<string> {
    try {
        const result = await ai.models.generateContent({
            model: 'gemini-2.5-flash', // Fast text model for prompt engineering
            contents: `
                You are a strict Gatekeeper and Prompt Engineer for a Roblox-Only Image Generator.
                Your task: Rewrite the user's prompt to ensure it generates a ROBLOX ASSET.
                
                USER INPUT: "${userPrompt}"
                
                TRANSFORMATION RULES:
                1. **Enforce Roblox Style**: If the user asks for a "dog", rewrite it to "A cute blocky Roblox pet dog, simulator style". If they ask for a "soldier", rewrite to "Roblox military avatar, tactical gear, R15 rig".
                2. **Block Realism**: If the user asks for "photorealistic real life", force it into "High fidelity 8k Roblox GFX, blender render, realistic textures on blocky avatar".
                3. **Keywords**: ALWAYS add: "Roblox GFX", "Blender Cycles", "High Quality", "3D Render", "Studs", "Plastic Texture".
                4. **Negative Constraints**: Ensure the description implies NO text, NO 2D drawings, NO fuzzy/blurry elements, NO human skin (must be Roblox avatar skin).
                
                OUTPUT FORMAT:
                Return ONLY the rewritten prompt string. Do not add explanations.
            `
        });
        return result.text || userPrompt;
    } catch (e) {
        console.warn("Prompt refinement failed, using original:", e);
        // Fallback if the text model is rate limited or fails
        return `Roblox GFX, High Quality 3D Render: ${userPrompt}`;
    }
}

const generateImage = async (prompt: string, referenceImageBase64?: string, aspectRatio: string = '16:9'): Promise<ChatMessage> => {
  try {
    const model = 'gemini-2.5-flash-image';
    let finalPrompt = "";
    let descriptionText = "";
    
    // 1. Refine the prompt to fix "listening" issues and "quality"
    if (!referenceImageBase64) {
        const refinedUserPrompt = await refineImagePrompt(prompt);
        finalPrompt = `
        GENERATE A ROBLOX IMAGE.
        PROMPT: ${refinedUserPrompt}
        
        STRICT VISUAL CONSTRAINTS:
        - **Subject**: MUST BE A ROBLOX AVATAR or ROBLOX GAME ASSET. No real humans.
        - **Style**: 3D Blender Cycles Render.
        - **Lighting**: Dramatic, Volumetric, High Contrast.
        - **Environment**: 3D Digital Art, Roblox Game World.
        `;
        descriptionText = `Generated Roblox GFX based on: "${prompt}"`;
    } else {
        // For image editing, we need a specific instruction structure
        finalPrompt = `
        Turn this image into a High-Quality Roblox GFX Render.
        Instruction: ${prompt}
        Style: Blender Cycles, 8k, Volumetric Lighting, High Fidelity.
        Ensure the character looks like a high-end Roblox R15 avatar.
        `;
        descriptionText = `Edited GFX based on: "${prompt}"`;
    }

    let contents: any = finalPrompt;

    if (referenceImageBase64) {
         const matches = referenceImageBase64.match(/^data:(.+);base64,(.+)$/);
         if (matches) {
             contents = {
                parts: [
                    { inlineData: { mimeType: matches[1], data: matches[2] } },
                    { text: finalPrompt }
                ]
             };
         }
    }
    
    // 2. Generate
    const response = await ai.models.generateContent({
      model: model,
      contents: contents,
      config: {
        imageConfig: {
            aspectRatio: aspectRatio
        }
      }
    });

    let imageUrl = '';
    
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          break;
        }
      }
    }

    if (!imageUrl) {
       return {
            id: crypto.randomUUID(),
            role: MessageRole.MODEL,
            content: response.text || "I couldn't generate the visual. The description might be too complex for the current model.",
            type: MessageType.TEXT,
            timestamp: Date.now()
       }
    }

    return {
      id: crypto.randomUUID(),
      role: MessageRole.MODEL,
      content: descriptionText,
      type: MessageType.IMAGE,
      timestamp: Date.now(),
      metadata: {
        imageUrl: imageUrl
      }
    };

  } catch (error: any) {
     console.error("Image Gen Error:", error);
     return {
      id: crypto.randomUUID(),
      role: MessageRole.MODEL,
      content: getFriendlyErrorMessage(error),
      type: MessageType.ERROR,
      timestamp: Date.now(),
    };
  }
}