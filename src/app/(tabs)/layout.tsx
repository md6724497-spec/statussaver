import { MainNav } from "@/components/layout/main-nav";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full">
      <MainNav />
      <main className="flex min-h-screen flex-col md:pl-64">
        <div className="flex-1 pb-16 md:pb-0">
          {children}
        </div>
      </main>
    </div>
  );
}
