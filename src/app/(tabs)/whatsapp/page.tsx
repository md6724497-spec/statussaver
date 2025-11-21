import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Smartphone } from "lucide-react";

export default function WhatsAppPage() {
  return (
    <div className="flex h-full min-h-[80vh] flex-col items-center justify-center p-4 md:p-8">
      <Card className="w-full max-w-lg text-center shadow-lg">
        <CardHeader>
          <div className="mx-auto rounded-full bg-primary/10 p-4">
            <Smartphone className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="mt-4">WhatsApp Status Saver</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This feature requires access to your phone's local files, which isn't possible in a web browser for security reasons.
          </p>
          <p className="mt-2 text-muted-foreground">
            The native mobile version of StatusVerse allows you to browse and save WhatsApp statuses directly.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
