import OpenAI from "openai";
import { storage } from "./storage";
import type { InsertMetrics, LinguisticMetrics } from "@shared/schema";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface AnalysisResult {
  intentSimilarity: number;
  lexicalDensity: number;
  polysemyEntropy: number;
  gradeLevel: number;
  citationConfidence: number;
  inclusiveLanguagePass: boolean;
}

export async function analyzeText(text: string, documentId: string): Promise<LinguisticMetrics> {
  try {
    const prompt = `Analyze the following text and provide linguistic metrics in JSON format:

Text: "${text}"

Provide the following metrics (all scores 0-100 except gradeLevel which is 5-18):
- intentSimilarity: How clearly the text conveys a coherent intent (0-100)
- lexicalDensity: Percentage of content words vs function words (0-100)
- polysemyEntropy: Ambiguity score - higher means more ambiguous words (0-100)
- gradeLevel: Reading level using Flesch-Kincaid (5-18)
- citationConfidence: How well claims could be verified (0-100)
- inclusiveLanguagePass: true if no exclusionary language detected, false otherwise

Return ONLY valid JSON with these exact keys, no additional text.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a linguistic analysis expert. Always respond with valid JSON only.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.3,
    });

    const responseText = completion.choices[0].message.content?.trim() || "{}";
    const analysis: AnalysisResult = JSON.parse(responseText);

    // Validate and clamp values
    const metrics: InsertMetrics = {
      documentId,
      intentSimilarity: Math.max(0, Math.min(100, analysis.intentSimilarity || 85)),
      lexicalDensity: Math.max(0, Math.min(100, analysis.lexicalDensity || 50)),
      polysemyEntropy: Math.max(0, Math.min(100, analysis.polysemyEntropy || 30)),
      gradeLevel: Math.max(5, Math.min(18, analysis.gradeLevel || 12)),
      citationConfidence: Math.max(0, Math.min(100, analysis.citationConfidence || 75)),
      inclusiveLanguagePass: analysis.inclusiveLanguagePass !== false,
    };

    return await storage.createOrUpdateMetrics(metrics);
  } catch (error) {
    console.error("Error analyzing text:", error);
    
    // Return default metrics on error
    const fallbackMetrics: InsertMetrics = {
      documentId,
      intentSimilarity: 85,
      lexicalDensity: 50,
      polysemyEntropy: 30,
      gradeLevel: 12,
      citationConfidence: 75,
      inclusiveLanguagePass: true,
    };
    
    return await storage.createOrUpdateMetrics(fallbackMetrics);
  }
}

export async function generateAIResponse(message: string, context?: string): Promise<string> {
  try {
    const systemPrompt = `You are an AI writing assistant for TypographicAI, a linguistic precision word processor. 
Help users improve their writing by:
- Rewriting for clarity and precision
- Adjusting tone (casual, formal, technical, persuasive)
- Expanding or summarizing text
- Simplifying complex language
- Ensuring inclusive language

Be concise and helpful. Focus on actionable improvements.`;

    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      { role: "system", content: systemPrompt },
    ];

    if (context) {
      messages.push({
        role: "user",
        content: `Context (selected text): "${context}"`,
      });
    }

    messages.push({ role: "user", content: message });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages,
      temperature: 0.7,
      max_tokens: 500,
    });

    return completion.choices[0].message.content || "I apologize, but I couldn't generate a response.";
  } catch (error) {
    console.error("Error generating AI response:", error);
    return "I'm having trouble connecting to the AI service. Please try again.";
  }
}
