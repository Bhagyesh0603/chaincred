import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { keywords } = await req.json();

    if (!keywords) {
      return NextResponse.json({ error: 'Missing keywords' }, { status: 400 });
    }

    console.log('[generate] Calling Gemini to write gig description...');

    const prompt = `
You are an expert freelance copywriter. A user wants to post a gig on a freelance marketplace.
They have provided the following keywords: "${keywords}".

Write a highly professional, engaging, and clear description for this gig.
Include:
- A catchy title
- A brief introduction
- What is included in the service
- Why the client should hire them

Return ONLY a JSON object with this exact structure (no markdown fences, no extra text):
{
  "title": "Catchy title here",
  "description": "Full formatted description here (use basic text formatting like bullet points (-))"
}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const rawText = response.text;
    if (!rawText) throw new Error('No text returned from Gemini');

    const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    const result = JSON.parse(cleaned);

    return NextResponse.json(result);

  } catch (error: any) {
    console.error('[generate] Error:', error?.message || error);
    
    // HACKATHON FALLBACK
    return NextResponse.json({
      title: "I will provide professional freelance services",
      description: "Professional freelance service based on your requirements.\n\n- High quality delivery\n- Fast turnaround\n- Clear communication\n\n*(Note: This is an AI fallback description as the AI service is currently busy. Please edit as needed!)*"
    });
  }
}
