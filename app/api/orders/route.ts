import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { gigId, client, amount } = await req.json();

    if (!gigId || !client || amount === undefined) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const gig = await prisma.gig.findUnique({
      where: { id: Number(gigId) },
    });

    if (!gig) {
      return NextResponse.json({ error: "Gig not found" }, { status: 404 });
    }

    const contractId = Date.now();
    const order = await prisma.order.create({
      data: {
        contractId,
        gigId: gig.id,
        client,
        freelancer: gig.freelancer,
        amount: Number(amount),
        status: "active",
        lockTxHash: `mock-${contractId}`,
      },
    });

    return NextResponse.json({ success: true, order });
  } catch (error: any) {
    console.error("[orders] DB Error:", error);
    return NextResponse.json(
      { error: error?.message || "Error creating order" },
      { status: 500 }
    );
  }
}
