import { DashboardShell } from "@/components/layout/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LeaderboardWidget } from "@/components/dashboard/leaderboard-widget"
import { TrendingToolsWidget } from "@/components/dashboard/trending-tools-widget"
import { ResearchPapersWidget } from "@/components/dashboard/research-papers-widget"
import { USER_STATS } from "@/lib/data"

export default function Home() {
  return (
    <DashboardShell>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total AI Papers</CardTitle>
            <span className="text-xs text-muted-foreground">+20.1%</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">{USER_STATS.totalPapers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Published this week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Models</CardTitle>
            <span className="text-xs text-primary">+15%</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">{USER_STATS.newModels}</div>
            <p className="text-xs text-muted-foreground">Since yesterday</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Agents</CardTitle>
            <span className="text-xs text-muted-foreground">+7%</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">{USER_STATS.activeAgents}</div>
            <p className="text-xs text-muted-foreground">Tracking live</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Market Sentinel</CardTitle>
            <span className="text-xs text-primary">Bullish</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">{USER_STATS.sentimentIndex}</div>
            <p className="text-xs text-muted-foreground">AI Sentiment Index</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 h-auto lg:h-[600px]">
        <Card className="col-span-4 max-h-[600px] overflow-hidden">
          <CardHeader>
            <CardTitle>Market Intelligence</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <LeaderboardWidget />
          </CardContent>
        </Card>
        <Card className="col-span-3 h-full">
          <TrendingToolsWidget />
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <ResearchPapersWidget />
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center">
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none font-mono">
                      NEW PAPER: GPT-5 Architecture
                    </p>
                    <p className="text-sm text-muted-foreground">
                      OpenAI • 2m ago
                    </p>
                  </div>
                  <div className="ml-auto font-medium text-primary text-xs">
                    HIGH
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
