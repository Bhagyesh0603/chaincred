import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { title, description, price, freelancer, txHash, imageUrl } = await req.json();

    if (!title || !description || !price || !freelancer) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Since we are mocking the smart contract sequence in the dashboard for now, 
    // we'll assign a random contractId just to satisfy the unique constraint.
    const mockContractId = Math.floor(Math.random() * 1000000);

    const gig = await prisma.gig.create({
      data: {
        contractId: mockContractId,
        freelancer: freelancer,
        title: title,
        description: description,
        category: "Freelance", // Default mock category
        price: parseFloat(price),
        imageUrl: imageUrl || null,
        active: true,
      }
    });

    return NextResponse.json({ success: true, gig });
  } catch (error: any) {
    console.error("[gigs] DB Error:", error);
    return NextResponse.json(
      { error: error.message || "Error saving to DB" },
      { status: 500 }
    );
  }
}
