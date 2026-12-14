import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

export const analyzeFeedback = async (feedbackText: string): Promise<AnalysisResult> => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing GEMINI_API_KEY. Create a .env file with GEMINI_API_KEY=your_key and restart the dev server.");
  }
  const ai = new GoogleGenAI({ apiKey });

  // Using gemini-3-pro-preview for advanced reasoning and complex text tasks
  const modelId = "gemini-3-pro-preview"; 

  const prompt = `
    Act as a senior customer insights analyst in a SaaS company.
    Be concise, structured, and business-focused.
    Prefer bullet points over long paragraphs.
    Avoid jargon unless necessary.

    You will be given customer feedback entries. The input may be a single block of text or multiple lines.
    First, analyze each entry individually. Then, compute overall aggregates.

    Your tasks:
    1. Infer overall sentiment and specific feedback details.
    2. Extract key themes, pain points, and positive signals.
    3. Classify customers as promoter, passive, or detractor.
    4. Provide a strategic "Action Plan".

    Based on all feedback, specifically answer in the strategic analysis:
    - What should the product team prioritize in the next 7 days? List 3 concrete actions.
    - What should customer support change immediately?
    - What is the biggest risk if the business does nothing?

    Before producing the final JSON:
    - Think through the feedback and jot down your reasoning.
    - Check if the themes, sentiment, and recommendations are consistent.
    - Only then output the final JSON.

    Example input:
    """
    The product is great but support is slow and I had to wait 3 days for a response.
    """

    Example JSON structure (follow this schema):
    {
      "overall": {
        "sentiment_distribution": { "positive": 0, "neutral": 1, "negative": 0 },
        "top_themes": ["support speed", "product quality"],
        "top_pain_points": ["slow response time"],
        "top_positive_signals": ["great product"],
        "executive_summary": "Users value the product but are at risk due to slow support.",
        "strategic_analysis": {
             "next_7_days_priorities": ["Investigate support delays"],
             "immediate_support_actions": ["Implement auto-responders"],
             "risk_of_inaction": "Churn of otherwise happy customers"
        }
      },
      "per_feedback": [
        {
            "id": "1",
            "text": "The product is great but support is slow...",
            "sentiment": "neutral",
            "customer_segment": "passive",
            "themes": ["product quality", "support speed"],
            "pain_points": ["slow support response"],
            "positive_signals": ["great product"],
            "summary": "Customer likes product but frustrated by wait time."
        }
      ]
    }

    Input Data:
    """
    ${feedbackText}
    """
  `;

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      overall: {
        type: Type.OBJECT,
        properties: {
          sentiment_distribution: {
            type: Type.OBJECT,
            properties: {
              positive: { type: Type.NUMBER, description: "Count of positive items" },
              neutral: { type: Type.NUMBER, description: "Count of neutral items" },
              negative: { type: Type.NUMBER, description: "Count of negative items" },
            },
            required: ["positive", "neutral", "negative"]
          },
          top_themes: { type: Type.ARRAY, items: { type: Type.STRING } },
          top_pain_points: { type: Type.ARRAY, items: { type: Type.STRING } },
          top_positive_signals: { type: Type.ARRAY, items: { type: Type.STRING } },
          executive_summary: { type: Type.STRING, description: "2-3 sentence high-level summary" },
          strategic_analysis: {
             type: Type.OBJECT,
             properties: {
                 next_7_days_priorities: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 concrete actions for product team" },
                 immediate_support_actions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Immediate changes for support" },
                 risk_of_inaction: { type: Type.STRING, description: "Biggest risk if nothing is done" }
             },
             required: ["next_7_days_priorities", "immediate_support_actions", "risk_of_inaction"]
          }
        },
        required: ["sentiment_distribution", "top_themes", "top_pain_points", "top_positive_signals", "executive_summary", "strategic_analysis"]
      },
      per_feedback: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            text: { type: Type.STRING },
            sentiment: { type: Type.STRING, enum: ["positive", "neutral", "negative"] },
            customer_segment: { type: Type.STRING, enum: ["promoter", "passive", "detractor"] },
            themes: { type: Type.ARRAY, items: { type: Type.STRING } },
            pain_points: { type: Type.ARRAY, items: { type: Type.STRING } },
            positive_signals: { type: Type.ARRAY, items: { type: Type.STRING } },
            summary: { type: Type.STRING }
          },
          required: ["id", "text", "sentiment", "customer_segment", "themes", "pain_points", "positive_signals", "summary"]
        }
      }
    },
    required: ["overall", "per_feedback"]
  };

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: schema
    }
  });

  if (!response.text) {
    throw new Error("No response from Gemini");
  }

  try {
    const result = JSON.parse(response.text) as AnalysisResult;
    return result;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Failed to parse analysis results");
  }
};
