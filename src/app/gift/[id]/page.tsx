import React, { Suspense } from "react";
import { GiftViewerClient } from "@/components/GiftViewerClient";

async function GiftInner({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ d?: string }>;
}) {
  const { id } = await params;
  const { d } = await searchParams;
  return <GiftViewerClient id={id} encodedPayload={d} />;
}

export default function GiftPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ d?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#fff5f8] text-sm font-medium text-[#ff2e79]">
          Đang mở món quà...
        </div>
      }
    >
      <GiftInner params={params} searchParams={searchParams} />
    </Suspense>
  );
}
