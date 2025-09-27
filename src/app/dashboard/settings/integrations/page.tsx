"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Facebook, Instagram, Youtube, KeyRound } from "lucide-react";
import { useState } from "react";

const IntegrationCard = ({
  platform,
  Icon,
}: {
  platform: string;
  Icon: React.ElementType;
}) => {
    const [isConnected, setIsConnected] = useState(false);

    const toggleConnection = () => {
        setIsConnected(!isConnected);
    }

    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <div className="flex items-center gap-3">
            <Icon className="h-8 w-8" />
            <CardTitle className="text-xl">{platform}</CardTitle>
          </div>
          <Button variant={isConnected ? "secondary" : "default"} onClick={toggleConnection}>
            {isConnected ? "Disconnect" : "Connect"}
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor={`${platform}-api-key`}>
              API Key <KeyRound className="inline-block h-4 w-4 ml-1" />
            </Label>
            <Input
              id={`${platform}-api-key`}
              placeholder={`Enter your ${platform} API Key`}
              disabled={!isConnected}
            />
          </div>
        </CardContent>
        <CardFooter>
          <CardDescription>
            {isConnected
              ? `Your ${platform} account is connected.`
              : `Connect your ${platform} account to start posting.`}
          </CardDescription>
        </CardFooter>
      </Card>
    );
};

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
       <Card>
        <CardHeader>
            <CardTitle>Platform Integrations</CardTitle>
            <CardDescription>
              Connect your social media accounts to enable automatic posting. This is a prototype, so these are just for show.
            </CardDescription>
        </CardHeader>
       </Card>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        <IntegrationCard platform="YouTube" Icon={Youtube} />
        <IntegrationCard platform="Facebook" Icon={Facebook} />
        <IntegrationCard platform="Instagram" Icon={Instagram} />
      </div>
    </div>
  );
}
