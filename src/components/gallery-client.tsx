"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Download, Facebook, Instagram, Trash2, Video } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

import { useLocalStorage } from "@/hooks/use-local-storage";
import type { MediaItem } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function GalleryClient() {
  const [items, setItems] = useLocalStorage<MediaItem[]>("gallery-items", []);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const deleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };
  
  if (!isMounted) {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
                <div key={i} className="aspect-video animate-pulse rounded-lg bg-muted"></div>
            ))}
        </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-lg border-2 border-dashed py-20 text-center">
        <h3 className="text-xl font-semibold">Your Gallery is Empty</h3>
        <p className="mt-2 text-muted-foreground">
          Start by downloading media from Instagram or Facebook.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => (
        <Dialog key={item.id}>
          <DialogTrigger asChild>
            <Card className="group cursor-pointer overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg">
              <div className="relative aspect-video">
                <Image
                  src={item.thumbnailUrl}
                  alt="Gallery item thumbnail"
                  fill
                  className="object-cover"
                  data-ai-hint="media thumbnail"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                {item.type === 'video' && (
                    <div className="absolute top-2 right-2 rounded-full bg-black/50 p-2">
                        <Video className="h-4 w-4 text-white" />
                    </div>
                )}
                 {item.source === 'instagram' && (
                    <div className="absolute top-2 left-2 rounded-full bg-black/50 p-2">
                        <Instagram className="h-4 w-4 text-white" />
                    </div>
                )}
                 {item.source === 'facebook' && (
                    <div className="absolute top-2 left-2 rounded-full bg-black/50 p-2">
                        <Facebook className="h-4 w-4 text-white" />
                    </div>
                )}
                <div className="absolute bottom-2 left-2 right-2">
                    <p className="truncate text-xs font-medium text-white">
                        Saved {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
                    </p>
                </div>
              </div>
            </Card>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
                <DialogTitle>Media Preview</DialogTitle>
            </DialogHeader>
            <div className="grid gap-6 pt-4 md:grid-cols-2">
                <div className="flex w-full items-center justify-center overflow-hidden rounded-lg bg-muted aspect-video">
                     {item.type === 'image' ? (
                        <Image
                            src={item.url}
                            alt="Downloaded Media"
                            width={1080}
                            height={1080}
                            className="h-full w-full object-contain"
                            data-ai-hint="downloaded media"
                        />
                    ) : (
                        <video
                            src={item.url}
                            controls
                            autoPlay
                            className="h-full w-full"
                        />
                    )}
                </div>
                <div className="flex flex-col gap-4">
                    <div>
                        <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Source</h3>
                        <p className="capitalize flex items-center gap-2">{item.source === 'instagram' ? <Instagram className="h-5 w-5"/> : <Facebook className="h-5 w-5"/>} {item.source}</p>
                    </div>
                    <div>
                        <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Saved</h3>
                        <p>{formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}</p>
                    </div>
                     <div>
                        <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Tags</h3>
                         <div className="flex flex-wrap gap-2">
                            {item.tags.map(tag => (
                                <Badge key={tag} variant="secondary">{tag}</Badge>
                            ))}
                        </div>
                    </div>
                    <div className="mt-auto flex flex-wrap gap-2 pt-4">
                        <Button asChild>
                            <a href={item.url} download target="_blank" rel="noopener noreferrer">
                                <Download className="mr-2 h-4 w-4" />
                                Download File
                            </a>
                        </Button>
                        <Button variant="destructive" onClick={() => deleteItem(item.id)}>
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                        </Button>
                    </div>
                </div>
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
