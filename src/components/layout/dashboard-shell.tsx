"use client"

import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { ScrollArea } from "@/components/ui/scroll-area"

interface DashboardShellProps {
    children: React.ReactNode
}

export function DashboardShell({ children }: DashboardShellProps) {
    return (
        <div className="flex min-h-screen flex-col md:flex-row">
            {/* Sidebar - hidden on mobile, visible on desktop */}
            <aside className="w-64 hidden md:block shrink-0">
                <Sidebar className="fixed w-64" />
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col md:ml-64 min-w-0 bg-background text-foreground">
                <Header />
                <ScrollArea className="flex-1 h-[calc(100vh-3.5rem)]">
                    <main className="flex-1 p-6 space-y-6">
                        {children}
                    </main>
                </ScrollArea>
            </div>
        </div>
    )
}
