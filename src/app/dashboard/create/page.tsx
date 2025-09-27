import { ContentForm } from "@/components/dashboard/create/content-form";
import { Suspense } from "react";

function ContentFormFallback() {
    return <div>Loading form...</div>
}

export default function CreateContentPage() {
  return (
    <Suspense fallback={<ContentFormFallback />}>
      <ContentForm />
    </Suspense>
  );
}
