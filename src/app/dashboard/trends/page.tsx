import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockTrends } from "@/lib/mock-data";
import { ArrowRight } from "lucide-react";

export default function TrendsPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {mockTrends.map((trend) => (
        <Card key={trend.id} className="flex flex-col">
          <CardHeader>
             <div className="aspect-video relative overflow-hidden rounded-lg mb-4">
              <Image 
                src={trend.imageUrl} 
                alt={trend.title} 
                fill
                className="object-cover"
                data-ai-hint="trending abstract"
              />
            </div>
            <CardTitle>{trend.title}</CardTitle>
            <CardDescription>{trend.description}</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-xs text-muted-foreground">Source: {trend.source}</p>
          </CardContent>
          <CardFooter>
            <Button asChild className="w-full">
              <Link href={`/dashboard/create?topic=${encodeURIComponent(trend.title)}`}>
                Create post from this topic
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
