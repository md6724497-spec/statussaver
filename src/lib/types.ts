export type MediaItem = {
  id: string;
  url: string;
  type: 'image' | 'video';
  tags: string[];
  source: 'instagram' | 'facebook' | 'whatsapp';
  thumbnailUrl: string;
  createdAt: string;
};
