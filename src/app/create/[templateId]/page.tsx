import React, { Suspense } from "react";
import { CreateGiftClient } from "@/components/CreateGiftClient";

async function CreateGiftInner({
  params,
  searchParams,
}: {
  params: Promise<{ templateId: string }>;
  searchParams: Promise<{ edit?: string }>;
}) {
  const { templateId } = await params;
  const { edit } = await searchParams;
  return <CreateGiftClient templateId={templateId} editGiftId={edit} />;
}

export default function CreateGiftPage({
  params,
  searchParams,
}: {
  params: Promise<{ templateId: string }>;
  searchParams: Promise<{ edit?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#fff9fb] text-sm font-medium text-pink-500">
          Đang tải trình thiết kế...
        </div>
      }
    >
      <CreateGiftInner params={params} searchParams={searchParams} />
    </Suspense>
  );
}
