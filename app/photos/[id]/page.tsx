import { Suspense } from "react";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense>
      <PageContent params={params} />
    </Suspense>
  );
}

async function PageContent({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  return <div className="card">{id}</div>;
}
