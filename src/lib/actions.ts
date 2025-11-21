"use server";

import { generateTagsForMedia } from "@/ai/flows/tagging";

export type MediaInfoResult = {
  success: true;
  url: string;
  thumbnailUrl: string;
  type: 'image' | 'video';
  tags: string[];
} | {
  success: false;
  error: string;
}

export async function getMediaInfo(url: string, source: 'instagram' | 'facebook'): Promise<MediaInfoResult> {
  if (!url || !url.startsWith('http')) {
    return { success: false, error: 'Please enter a valid URL.' };
  }

  try {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const isVideo = Math.random() > 0.5;
    const seed = url.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    const mediaUrl = isVideo 
      ? 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
      : `https://picsum.photos/seed/${seed}/1080/1350`;

    const thumbnailUrl = isVideo
      ? `https://picsum.photos/seed/${seed}/1080/1350`
      : mediaUrl;

    const tags = await generateTagsForMedia(url);

    return {
      success: true,
      url: mediaUrl,
      thumbnailUrl,
      type: isVideo ? 'video' : 'image',
      tags,
    };

  } catch (e) {
    console.error(e);
    return { success: false, error: 'Failed to download media. The link may be private or invalid.' };
  }
}
