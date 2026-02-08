"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Newspaper, 
  BarChart3, 
  TrendingUp, 
  Settings, 
  Bell,
  Search,
  Zap
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()

  const routes = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      href: "/dashboard",
      active: pathname === "/dashboard",
    },
    {
      label: "News Feed",
      icon: Newspaper,
      href: "/news",
      active: pathname === "/news",
    },
    {
      label: "Leaderboards",
      icon: BarChart3,
      href: "/leaderboards",
      active: pathname === "/leaderboards",
    },
    {
      label: "Trending Tools",
      icon: TrendingUp,
      href: "/tools",
      active: pathname === "/tools",
    },
    {
      label: "Market Analysis",
      icon: Zap,
      href: "/analysis",
      active: pathname === "/analysis",
    },
  ]

  return (
    <div className={cn("pb-12 h-screen border-r border-border bg-sidebar", className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight text-sidebar-primary">
            AIDaily
          </h2>
          <div className="px-4 mb-4">
             <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search..." className="pl-8 bg-sidebar-accent/50 border-sidebar-border" />
              </div>
          </div>
          <div className="space-y-1">
            {routes.map((route) => (
              <Button
                key={route.href}
                variant={route.active ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start font-medium",
                  route.active 
                    ? "bg-sidebar-accent text-sidebar-primary border-r-2 border-sidebar-primary rounded-none" 
                    : "text-sidebar-foreground hover:text-sidebar-primary hover:bg-sidebar-accent/50"
                )}
                asChild
              >
                <Link href={route.href}>
                  <route.icon className="mr-2 h-4 w-4" />
                  {route.label}
                </Link>
              </Button>
            ))}
          </div>
        </div>
        
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Configuration
          </h2>
          <div className="space-y-1">
             <Button variant="ghost" className="w-full justify-start text-sidebar-foreground hover:text-sidebar-primary">
              <Bell className="mr-2 h-4 w-4" />
              Alerts
            </Button>
            <Button variant="ghost" className="w-full justify-start text-sidebar-foreground hover:text-sidebar-primary">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
