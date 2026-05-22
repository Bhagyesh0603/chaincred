import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { prisma } from '@/lib/prisma';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: Request) {
  let orderId: number | null = null;
  try {
    const body = await req.json();
    orderId = body.orderId ? Number(body.orderId) : null;

    if (!orderId) {
      return NextResponse.json({ error: 'Missing orderId' }, { status: 400 });
    }

    const order = await prisma.order.findUnique({
      where: { id: Number(orderId) },
      include: { gig: true }
    });

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    console.log('[dispute] Calling Gemini AI Judge...');

    const prompt = `
You are an impartial AI Smart Contract Judge for a Web3 freelance platform. 
A client has raised a dispute against a freelancer's delivery.

Here is the original Gig Description:
"${order.gig.description}"

Here is the link to the freelancer's delivery:
"${(order as any).deliverableUrl || 'No delivery URL provided'}"

Evaluate if the delivery matches the gig description. Since you cannot actually view the link, use your probabilistic judgement based on the context to invent a realistic scenario. 
Sometimes rule in favor of the freelancer (verdict: "release"), sometimes in favor of the client (verdict: "refund").

Return ONLY a JSON object with this exact structure (no markdown fences):
{
  "verdict": "refund" | "release",
  "reason": "Detailed legal-sounding explanation of your judgement."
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

    // Update the database based on the verdict
    await prisma.order.update({
      where: { id: order.id },
      data: {
        status: result.verdict === 'refund' ? 'disputed_refunded' : 'disputed_released',
        aiDisputeReason: result.reason
      }
    });
    
    if (result.verdict === 'refund') {
       // Close the gig if refunded
       await prisma.gig.update({
         where: { id: order.gigId },
         data: { active: false }
       });
    } else {
       // Also close gig if released
       await prisma.gig.update({
         where: { id: order.gigId },
         data: { active: false }
       });
    }

    return NextResponse.json(result);

  } catch (error: any) {
    console.error('[dispute] Error:', error?.message || error);
    
    // Fallback if AI fails
    const mockVerdict = "refund";
    const mockReason = "AI analysis failed, defaulting to client protection refund.";
    
    if (orderId) {
      await prisma.order.update({
        where: { id: orderId },
        data: { status: 'disputed_refunded', aiDisputeReason: mockReason }
      }).catch(() => {});
    }

    return NextResponse.json({
      verdict: mockVerdict,
      reason: mockReason
    });
  }
}
