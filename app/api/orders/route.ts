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

    const contractId = Math.floor(Math.random() * 1000000000);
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

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { orderId, status, deliverableUrl } = body;

    if (!orderId) {
      return NextResponse.json({ error: "Missing orderId" }, { status: 400 });
    }

    const updateData: any = {};
    if (status) updateData.status = status;
    if (deliverableUrl) updateData.deliverableUrl = deliverableUrl;

    const order = await prisma.order.update({
      where: { id: Number(orderId) },
      data: updateData,
    });

    if (status === 'completed') {
      await prisma.gig.update({
        where: { id: order.gigId },
        data: { active: false }
      });
    }

    return NextResponse.json({ success: true, order });
  } catch (error: any) {
    console.error("[orders PATCH] DB Error:", error);
    return NextResponse.json(
      { error: error?.message || "Error updating order" },
      { status: 500 }
    );
  }
}
