"use client"

import { Button } from "@/components/ui/button"
import { Bell, User, Menu } from "lucide-react"
import { Ticker } from "@/components/dashboard/ticker"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Sidebar } from "@/components/layout/sidebar"
import { useState } from "react"

export function Header() {
    const [open, setOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 flex flex-col">
            <div className="w-full">
                <Ticker />
            </div>
            <div className="flex h-14 items-center px-4">
                <div className="flex items-center space-x-4">
                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden">
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="p-0 w-64">
                            <Sidebar className="border-none" />
                        </SheetContent>
                    </Sheet>
                    {/* Breadcrumbs or Page Title could go here */}
                    <span className="font-semibold text-lg hidden md:block">Dashboard</span>
                    <span className="font-semibold text-lg md:hidden">AIDaily</span>
                </div>
                <div className="ml-auto flex items-center space-x-4">
                    <Button variant="ghost" size="icon" className="hover:text-primary">
                        <Bell className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="hover:text-primary">
                        <User className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </header>
    )
}
