"use client";

import { useState } from "react";
import { ClipboardPaste, Download, Loader2, Save } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getMediaInfo, type MediaInfoResult } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import type { MediaItem } from "@/lib/types";
import { useLocalStorage } from "@/hooks/use-local-storage";

export function Downloader({ source }: { source: "instagram" | "facebook" }) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Extract<MediaInfoResult, {success: true}> | null>(null);
  const { toast } = useToast();
  const [_, setGalleryItems] = useLocalStorage<MediaItem[]>("gallery-items", []);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch (error) {
      toast({
        title: "Error",
        description: "Could not read from clipboard. Please paste the link manually.",
        variant: "destructive",
      });
    }
  };
  
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setResult(null);
    const response = await getMediaInfo(url, source);
    if(response.success){
        setResult(response);
    } else {
        toast({
            title: "Error",
            description: response.error,
            variant: "destructive",
        })
    }
    setLoading(false);
  }

  const handleSaveToGallery = () => {
    if (!result) return;
    const newItem: MediaItem = {
      id: new Date().toISOString(),
      url: result.url,
      thumbnailUrl: result.thumbnailUrl,
      type: result.type,
      tags: result.tags,
      source: source,
      createdAt: new Date().toISOString(),
    };
    setGalleryItems((prevItems) => [newItem, ...prevItems]);
    toast({
      title: "Saved!",
      description: "The media has been added to your gallery.",
    });
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
        <div className="relative w-full">
            <Input
            type="url"
            placeholder={`Paste ${source} link here...`}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            className="h-12 pr-12 text-base"
            />
            <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handlePaste}
            className="absolute right-1 top-1/2 h-10 w-10 -translate-y-1/2 text-muted-foreground"
            aria-label="Paste from clipboard"
            >
            <ClipboardPaste className="h-5 w-5" />
            </Button>
        </div>
        <Button type="submit" size="lg" className="h-12 w-full sm:w-auto" disabled={loading}>
          {loading ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : (
            <Download className="mr-2 h-5 w-5" />
          )}
          <span>{loading ? "Processing..." : "Download"}</span>
        </Button>
      </form>

      {result && (
        <Card className="animate-in fade-in-50 duration-500 mt-8 overflow-hidden">
            <CardHeader>
                <CardTitle>Download Ready</CardTitle>
                <CardDescription>Preview your media below. Save it to your gallery to access it later.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                <div className="mx-auto flex w-full max-w-2xl items-center justify-center overflow-hidden rounded-lg bg-muted aspect-square sm:aspect-video">
                    {result.type === 'image' ? (
                        <Image
                            src={result.url}
                            alt="Downloaded Media"
                            width={1080}
                            height={1350}
                            className="h-full w-full object-contain"
                        />
                    ) : (
                        <video
                            src={result.url}
                            controls
                            className="h-full w-full"
                        />
                    )}
                </div>
                <div>
                    <h3 className="mb-2 font-semibold">AI Generated Tags:</h3>
                    <div className="flex flex-wrap gap-2">
                        {result.tags.map(tag => (
                            <Badge key={tag} variant="secondary">{tag}</Badge>
                        ))}
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <Button onClick={handleSaveToGallery} className="w-full sm:w-auto">
                    <Save className="mr-2 h-4 w-4" />
                    Save to Gallery
                </Button>
            </CardFooter>
        </Card>
      )}
    </>
  );
}
