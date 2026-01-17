import { SidebarProvider, Sidebar, SidebarHeader, SidebarTrigger, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarContent, SidebarInset, SidebarFooter } from "@/components/ui/sidebar";
import Link from "next/link";
import { BarChart2, Home, LayoutDashboard, Settings, Vote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const adminAvatar = PlaceHolderImages.find(img => img.id === 'admin');

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-secondary/50">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
                <Vote className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg text-sidebar-foreground">VoteRight</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/admin"><LayoutDashboard />Dashboard</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/admin/analytics"><BarChart2 />Analytics</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
             <div className="flex items-center gap-3 p-2 rounded-md bg-muted">
                <Avatar className="h-9 w-9">
                    {adminAvatar && <AvatarImage src={adminAvatar.imageUrl} alt="Admin" data-ai-hint={adminAvatar.imageHint} />}
                    <AvatarFallback>A</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                    <span className="text-sm font-medium">Admin User</span>
                    <span className="text-xs text-muted-foreground">admin@voteright.com</span>
                </div>
             </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <header className="flex items-center justify-between p-4 border-b bg-background md:justify-end">
            <SidebarTrigger className="md:hidden" />
            <div className="flex items-center gap-4">
               <Button variant="ghost" asChild><Link href="/"><Home className="mr-2"/> View Site</Link></Button>
               <Button variant="outline"><Settings/> Settings</Button>
            </div>
          </header>
          <main className="p-4 md:p-6">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
