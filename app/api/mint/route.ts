import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { walletAddress, title, score, skillsJson, summary, repoUrl } = body;

    if (!walletAddress || !title || score === undefined || !skillsJson || !repoUrl) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Risk Mitigation: Mocking UGF transaction for the demo flow first.
    // In a real scenario, we'd use the UGF SDK to interact with Base Sepolia here.
    const mockTxHash = '0x' + crypto.randomBytes(32).toString('hex');
    const mockContractId = Math.floor(Math.random() * 1000000);

    // Save to database
    const credential = await prisma.credential.create({
      data: {
        walletAddress,
        title,
        score,
        skillsJson,
        summary: summary || '',
        repoUrl,
        txHash: mockTxHash,
        contractId: mockContractId,
      },
    });

    return NextResponse.json({
      credentialId: credential.id,
      txHash: mockTxHash,
      verifyUrl: `https://sepolia.basescan.org/tx/${mockTxHash}`, // Mock explorer link
    });

  } catch (error: any) {
    console.error('Mint API Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to mint credential' }, { status: 500 });
  }
}
