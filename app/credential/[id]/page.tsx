import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { CredentialClient } from "./CredentialClient";

export default async function CredentialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id, 10);

  if (isNaN(id)) {
    notFound();
  }

  const credential = await prisma.credential.findUnique({
    where: { id },
  });

  if (!credential) {
    notFound();
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 w-full max-w-5xl mx-auto">
      <CredentialClient credential={credential} />
    </div>
  );
}
