"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  Facebook,
  Instagram,
  Youtube,
  MoreHorizontal,
  PlusCircle,
  Calendar as CalendarIcon,
} from "lucide-react";
import { usePosts } from "@/lib/store";
import { format } from "date-fns";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Link from 'next/link';

const platformIcons = {
  facebook: <Facebook className="h-4 w-4" />,
  instagram: <Instagram className="h-4 w-4" />,
  youtube: <Youtube className="h-4 w-4" />,
};

const statusColors = {
  draft: "secondary",
  scheduled: "default",
  posted: "outline",
};

export function PostsTable() {
  const { posts, updatePost, deletePost } = usePosts();
  const [date, setDate] = useState<Date | undefined>(new Date());

  const handleSchedule = (post, scheduledDate) => {
    if (!scheduledDate) return;
    updatePost({ ...post, status: "scheduled", scheduledAt: scheduledDate });
  };
  
  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Topic</TableHead>
            <TableHead>Platforms</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Scheduled At</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {posts.map((post) => (
            <TableRow key={post.id}>
              <TableCell className="font-medium">{post.topic}</TableCell>
              <TableCell>
                <div className="flex gap-2">
                  {post.platforms.map((p) => (
                    <span key={p}>{platformIcons[p]}</span>
                  ))}
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={statusColors[post.status]}>{post.status}</Badge>
              </TableCell>
              <TableCell>
                {post.scheduledAt
                  ? format(new Date(post.scheduledAt), "PPP")
                  : "Not Scheduled"}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button aria-haspopup="true" size="icon" variant="ghost">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Toggle menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                         <Button variant="ghost" className="w-full justify-start font-normal px-2 py-1.5 text-sm">Schedule</Button>
                      </PopoverTrigger>
                       <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={(d) => handleSchedule(post, d)}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <DropdownMenuItem asChild>
                      <Link href={`/dashboard/create?postId=${post.id}`}>Edit</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive" onClick={() => deletePost(post.id)}>Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
