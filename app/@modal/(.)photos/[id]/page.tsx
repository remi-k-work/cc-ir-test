import { Suspense } from "react";
import { Modal } from "./modal";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense>
      <PageContent params={params} />
    </Suspense>
  );
}

async function PageContent({ params }: { params: Promise<{ id: string }> }) {
  const photoId = (await params).id;
  return <Modal>{photoId}</Modal>;
}
