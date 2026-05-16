import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { walletAddress, title, score, skillsJson, summary, repoUrl, txHash } = body;

    if (!walletAddress || !title || score === undefined || !skillsJson || !repoUrl) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // UGF handled the transaction on the frontend!
    // We expect the frontend to pass the real `txHash` returned by UGF.
    // If it's missing (e.g., testing without completing), we fall back to a mock hash.
    const finalTxHash = txHash || ('0x' + crypto.randomBytes(32).toString('hex'));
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
        txHash: finalTxHash,
        contractId: mockContractId,
      },
    });

    return NextResponse.json({
      credentialId: credential.id,
      txHash: finalTxHash,
      verifyUrl: `https://sepolia.basescan.org/tx/${finalTxHash}`, 
    });

  } catch (error: any) {
    console.error('Mint API Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to mint credential' }, { status: 500 });
  }
}
