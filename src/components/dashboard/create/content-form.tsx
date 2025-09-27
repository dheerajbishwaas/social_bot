"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { generateContentAction, updateContentAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Copy, Save, Sparkles, Calendar as CalendarIcon, Video } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { VideoPreview } from "./video-preview";
import { useSearchParams, useRouter } from "next/navigation";
import { usePosts } from "@/lib/store";
import type { Post, AnimationStyle } from "@/lib/types";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Slider } from "@/components/ui/slider";


function SubmitButton({ isEditing }: { isEditing: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {isEditing ? "Updating..." : "Generating..."}
        </>
      ) : isEditing ? (
        "Update Content"
      ) : (
        "Generate Content"
      )}
    </Button>
  );
}

export function ContentForm() {
  const { posts, addPost, updatePost } = usePosts();
  const searchParams = useSearchParams();
  const router = useRouter();
  const postId = searchParams.get('postId');
  const topicFromParams = searchParams.get('topic');

  const [postToEdit, setPostToEdit] = useState<Post | null>(null);

  const initialState = { message: null, data: null };
  const generateAction = postToEdit ? updateContentAction : generateContentAction;
  const [state, dispatch] = useActionState(generateAction, initialState);

  const { toast } = useToast();
  
  const [topic, setTopic] = useState('');
  const [generatedContent, setGeneratedContent] = useState<{videoScript: string, caption: string, hashtags: string[]} | null>(null);
  const [showVideoPreview, setShowVideoPreview] = useState(false);
  const [animationStyle, setAnimationStyle] = useState<AnimationStyle>('highlight');
  const [wpm, setWpm] = useState(150);


  useEffect(() => {
    if (postId) {
      const foundPost = posts.find(p => p.id === postId);
      if (foundPost) {
        setPostToEdit(foundPost);
        setTopic(foundPost.topic);
        if (foundPost.content) {
            setGeneratedContent(foundPost.content);
        }
        setAnimationStyle(foundPost.animationStyle || 'highlight');
        setWpm(foundPost.wpm || 150);
      }
    } else if (topicFromParams) {
      setTopic(topicFromParams);
      setGeneratedContent(null);
      setShowVideoPreview(false);
      setPostToEdit(null);
      setAnimationStyle('highlight');
      setWpm(150);
    } else {
      setTopic('');
      setGeneratedContent(null);
      setShowVideoPreview(false);
      setPostToEdit(null);
      setAnimationStyle('highlight');
      setWpm(150);
    }
  }, [postId, topicFromParams, posts]);

  useEffect(() => {
    if (state?.message === "success" && state.data) {
      setGeneratedContent(state.data);
      setShowVideoPreview(false); // Hide preview on new content
      toast({
        title: postToEdit ? "Content Updated!" : "Content Generated!",
        description: "Your social media content is ready.",
      });
      if (postToEdit) {
        // Here, we use the topic from the form state, not the component state
        const topicFromForm = (state.data as any).topic || postToEdit.topic;
        updatePost({ ...postToEdit, topic: topicFromForm, content: state.data, animationStyle, wpm });
        router.push('/dashboard/schedule');
      }
    } else if (state?.message && state.message !== 'success') {
      toast({
        title: postToEdit ? "Update Failed" : "Generation Failed",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state]);
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied to clipboard!" });
  };
  
  const handleSaveDraft = () => {
    if (!generatedContent || !topic) return;

    if(postToEdit) {
        updatePost({ ...postToEdit, topic, content: generatedContent, status: 'draft', animationStyle, wpm });
         toast({
          title: "Changes Saved to Drafts",
          description: `"${topic}" has been updated.`,
        });
    } else {
        const newPost: Post = {
          id: Date.now().toString(),
          topic: topic,
          platforms: [],
          status: 'draft',
          scheduledAt: null,
          content: generatedContent,
          createdAt: new Date(),
          animationStyle: animationStyle,
          wpm: wpm,
        };
        addPost(newPost);
        toast({
          title: "Saved to Drafts",
          description: `"${topic}" has been saved.`,
        });
    }
     router.push('/dashboard/schedule');
  };

  const handleSchedule = (scheduledDate: Date | undefined) => {
    if (!generatedContent || !topic || !scheduledDate) return;

    const newOrUpdatedPost: Post = postToEdit
      ? { ...postToEdit, topic, content: generatedContent, status: 'scheduled', scheduledAt: scheduledDate, animationStyle, wpm }
      : {
          id: Date.now().toString(),
          topic: topic,
          platforms: [],
          status: 'scheduled',
          scheduledAt: scheduledDate,
          content: generatedContent,
          createdAt: new Date(),
          animationStyle: animationStyle,
          wpm: wpm,
        };
    
    if (postToEdit) {
      updatePost(newOrUpdatedPost);
    } else {
      addPost(newOrUpdatedPost);
    }

    toast({
      title: "Post Scheduled!",
      description: `Your post "${topic}" is scheduled for ${scheduledDate.toLocaleDateString()}.`,
    });
    router.push('/dashboard/schedule');
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>{postToEdit ? 'Edit Content' : 'Content Generator'}</CardTitle>
          <CardDescription>
            {postToEdit ? 'Update the details for your post.' : 'Describe your topic and let our AI create amazing content for you.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={dispatch} className="space-y-6">
             {postToEdit && <input type="hidden" name="postId" value={postToEdit.id} />}
            <div className="space-y-2">
              <Label htmlFor="topic">Topic</Label>
              <Input id="topic" name="topic" placeholder="e.g., The future of AI" required value={topic} onChange={(e) => setTopic(e.target.value)} />
            </div>
            {!postToEdit && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="style">Style (Optional)</Label>
                  <Select name="style">
                    <SelectTrigger><SelectValue placeholder="Select a style" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="humorous">Humorous</SelectItem>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="storytelling">Storytelling</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tone">Tone (Optional)</Label>
                  <Select name="tone">
                    <SelectTrigger><SelectValue placeholder="Select a tone" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="informative">Informative</SelectItem>
                      <SelectItem value="persuasive">Persuasive</SelectItem>
                      <SelectItem value="inspirational">Inspirational</SelectItem>
                      <SelectItem value="excited">Excited</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
            <SubmitButton isEditing={!!postToEdit} />
          </form>
        </CardContent>
      </Card>
      
      {generatedContent ? (
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>{postToEdit ? 'Existing Content' : 'Generated Content'}</CardTitle>
            <div className="flex gap-4 flex-wrap items-center">
              <Button variant="outline" size="sm" onClick={() => setShowVideoPreview(!showVideoPreview)}><Video className="mr-2 h-4 w-4" /> {showVideoPreview ? 'Hide' : 'Show'} Video Preview</Button>
              <Button variant="outline" size="sm" onClick={handleSaveDraft}><Save className="mr-2 h-4 w-4" /> Save {postToEdit ? 'Changes' : 'Draft'}</Button>
              <Popover>
                <PopoverTrigger asChild>
                   <Button variant="outline" size="sm"><CalendarIcon className="mr-2 h-4 w-4" /> Schedule Post</Button>
                </PopoverTrigger>
                 <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    onSelect={(d) => handleSchedule(d)}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
               {showVideoPreview && (
                <div className="flex gap-4 items-center">
                  <div className="space-y-2">
                    <Label htmlFor="animationStyle" className="text-sm font-medium">Animation Style</Label>
                    <Select value={animationStyle} onValueChange={(value) => setAnimationStyle(value as AnimationStyle)}>
                      <SelectTrigger className="h-9 w-[120px]"><SelectValue placeholder="Select style" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="highlight">Highlight</SelectItem>
                        <SelectItem value="fadeIn">Fade In</SelectItem>
                        <SelectItem value="popUp">Pop Up</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2 flex-1">
                    <Label htmlFor="wpm" className="text-sm font-medium">Speed (WPM: {wpm})</Label>
                    <Slider 
                      id="wpm"
                      min={50} 
                      max={300}
                      step={10}
                      value={[wpm]}
                      onValueChange={(value) => setWpm(value[0])}
                    />
                  </div>
                </div>
               )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4 flex-1 overflow-auto">
            {showVideoPreview ? <VideoPreview script={generatedContent.videoScript || ""} animationStyle={animationStyle} wpm={wpm} /> : (
            <div className="space-y-4">
                <div>
                  <Label>Video Script</Label>
                  <div className="relative">
                    <Textarea name="videoScript" defaultValue={generatedContent.videoScript} className="h-32 pr-10" onChange={(e) => setGeneratedContent({...generatedContent, videoScript: e.target.value})} />
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={() => copyToClipboard(generatedContent.videoScript || "")}><Copy className="h-4 w-4" /></Button>
                  </div>
                </div>
                <div>
                  <Label>Caption</Label>
                  <div className="relative">
                    <Textarea name="caption" defaultValue={generatedContent.caption} className="h-24 pr-10" onChange={(e) => setGeneratedContent({...generatedContent, caption: e.target.value})} />
                     <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={() => copyToClipboard(generatedContent.caption || "")}><Copy className="h-4 w-4" /></Button>
                  </div>
                </div>
                <div>
                  <Label>Hashtags</Label>
                  <div className="relative">
                    <Textarea name="hashtags" defaultValue={generatedContent.hashtags?.join(' ')} className="h-20 pr-10" onChange={(e) => setGeneratedContent({...generatedContent, hashtags: e.target.value.split(' ')})} />
                     <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={() => copyToClipboard(generatedContent.hashtags?.join(' ') || "")}><Copy className="h-4 w-4" /></Button>
                  </div>
                </div>
            </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card className="flex items-center justify-center border-dashed">
            <div className="text-center text-muted-foreground p-8">
                <Sparkles className="mx-auto h-12 w-12" />
                <h3 className="mt-4 text-lg font-semibold">Your content will appear here</h3>
                <p className="mt-2 text-sm">Fill out the form and click "Generate" to get started.</p>
            </div>
        </Card>
      )}
    </div>
  );
}
