"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { customizePromptsAction } from "@/lib/actions";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Saving...
        </>
      ) : (
        "Save Changes"
      )}
    </Button>
  );
}

export default function SettingsPage() {
  const initialState = { success: false, message: "" };
  const [state, dispatch] = useActionState(customizePromptsAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.success ? "Success" : "Error",
        description: state.message,
        variant: state.success ? "default" : "destructive",
      });
    }
  }, [state, toast]);

  const defaultPrompts = {
      videoScript: `You are a social media expert. Generate an engaging video script of less than 200 words based on the topic provided.
Topic: {topic}
Style: {style}
Tone: {tone}`,
      caption: `Create a captivating social media caption for a post about {topic}.
Style: {style}
Tone: {tone}`,
      hashtags: `Provide a list of 5-7 relevant hashtags for a social media post about {topic}.`
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Prompts & Templates</CardTitle>
        <CardDescription>
          Customize the prompts and templates used by the AI to generate content.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={dispatch} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="videoScriptPrompt">Video Script Prompt</Label>
            <Textarea
              id="videoScriptPrompt"
              name="videoScriptPrompt"
              className="font-code h-32"
              defaultValue={defaultPrompts.videoScript}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="captionTemplate">Caption Template</Label>
            <Textarea
              id="captionTemplate"
              name="captionTemplate"
              className="font-code h-32"
               defaultValue={defaultPrompts.caption}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="hashtagTemplate">Hashtag Template</Label>
            <Textarea
              id="hashtagTemplate"
              name="hashtagTemplate"
              className="font-code h-32"
              defaultValue={defaultPrompts.hashtags}
            />
          </div>
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
