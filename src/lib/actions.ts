// @ts-nocheck
'use server';

import { redirect } from 'next/navigation';
import { generateSocialMediaContent } from '@/ai/flows/generate-social-media-content';
import { customizeAIPromptsAndTemplates } from '@/ai/flows/customize-ai-prompts-and-templates';
import { z } from 'zod';
import { generateAudioFromScript } from '@/ai/flows/generate-audio-from-script';


const loginSchema = z.object({
  email: z.string().email(),
});

export async function loginAction(prevState: any, formData: FormData) {
  const validatedFields = loginSchema.safeParse({
    email: formData.get('email'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid email address.',
    };
  }
  
  // Mock authentication logic
  return redirect('/dashboard');
}

export async function generateContentAction(prevState: any, formData: FormData) {
  const rawFormData = {
    topic: formData.get('topic') as string,
    style: formData.get('style') as string,
    tone: formData.get('tone') as string,
  };

  if (!rawFormData.topic) {
    return {
      data: null,
      message: 'Topic is required.',
    };
  }

  try {
    const result = await generateSocialMediaContent(rawFormData);
    return { data: result, message: 'success' };
  } catch (error) {
    console.error(error);
    return { data: null, message: 'Failed to generate content.' };
  }
}

export async function updateContentAction(prevState: any, formData: FormData) {
  const rawFormData = {
    postId: formData.get('postId') as string,
    topic: formData.get('topic') as string,
    videoScript: formData.get('videoScript') as string,
    caption: formData.get('caption') as string,
    hashtags: (formData.get('hashtags') as string).split(' '),
  };

  if (!rawFormData.topic) {
    return {
      data: null,
      message: 'Topic is required.',
    };
  }
  
  const updatedContent = {
    videoScript: rawFormData.videoScript,
    caption: rawFormData.caption,
    hashtags: rawFormData.hashtags,
  };

  // In a real app, you would update the database here.
  // For this mock, we'll just return the updated data.
  return { data: updatedContent, message: 'success' };
}


export async function customizePromptsAction(prevState: any, formData: FormData) {
  const rawFormData = {
    videoScriptPrompt: formData.get('videoScriptPrompt') as string,
    captionTemplate: formData.get('captionTemplate') as string,
    hashtagTemplate: formData.get('hashtagTemplate') as string,
  };

  try {
    const result = await customizeAIPromptsAndTemplates(rawFormData);
    if (result.success) {
      return { success: true, message: result.message };
    }
    return { success: false, message: result.message };
  } catch (error) {
    console.error(error);
    return { success: false, message: 'An error occurred while updating prompts.' };
  }
}
