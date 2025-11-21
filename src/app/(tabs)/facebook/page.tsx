import { Downloader } from "@/components/downloader";
import { Facebook } from "lucide-react";

export default function FacebookPage() {
  return (
    <div className="p-4 md:p-8">
      <div className="mb-6 flex items-center gap-4">
        <Facebook className="h-8 w-8 text-blue-600" />
        <h1 className="text-2xl font-bold md:text-3xl">Facebook Downloader</h1>
      </div>
      <p className="max-w-2xl text-muted-foreground mb-6">
        Paste the link of a Facebook video to download it. AI-powered tags will be automatically added for you.
      </p>
      <Downloader source="facebook" />
    </div>
  );
}
