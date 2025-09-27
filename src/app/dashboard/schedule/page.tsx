import { PostsTable } from "@/components/dashboard/schedule/posts-table";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from 'next/link';

export default function SchedulePage() {
  return (
    <div className="space-y-4">
        <div className="flex justify-end">
            <Button asChild>
                <Link href="/dashboard/create">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Post
                </Link>
            </Button>
        </div>
      <PostsTable />
    </div>
  );
}
