import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "./ui/table";
import { 
  NIFTY_100_SAMPLE, 
  calculateHealthScore, 
  Company 
} from "@/src/lib/intelligence";
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Activity, 
  TrendingUp, 
  AlertCircle,
  Database
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  Cell
} from "recharts";

export function Dashboard({ onSelectCompany }: { onSelectCompany: (company: Company) => void }) {
  const analyzedCompanies = NIFTY_100_SAMPLE.map(comp => ({
    ...comp,
    analysis: calculateHealthScore(comp)
  }));

  const chartData = analyzedCompanies.map(c => ({
    name: c.symbol,
    score: c.analysis.healthScore
  }));

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Nifty 100 Index" value="22,419" change="+1.24%" trend="up" />
        <StatCard title="Avg. Health Score" value="68.4" change="+2.1" trend="up" />
        <StatCard title="Top Sector" value="IT Services" change="+15% YoY" trend="up" />
        <StatCard title="Anomalies Detected" value="3" change="Today" trend="down" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Health Distribution Chart */}
        <Card className="lg:col-span-2 overflow-hidden border-none shadow-md bg-card/60 backdrop-blur-md">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg font-display">System Intelligence: Health Score Distribution</CardTitle>
                <CardDescription>ML-driven performance evaluation across the sandbox dataset</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] mt-4">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                        <XAxis dataKey="name" fontSize={11} tickLine={false} axisLine={false} />
                        <YAxis hide />
                        <Tooltip 
                            contentStyle={{ backgroundColor: 'hsl(var(--card))', border: 'none', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            cursor={{ fill: 'transparent' }}
                        />
                        <Bar dataKey="score" radius={[4, 4, 0, 0]} barSize={40}>
                           {chartData.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={entry.score > 70 ? 'var(--color-brand-green)' : entry.score > 40 ? 'var(--color-brand-yellow)' : 'var(--color-brand-red)'} />
                           ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>

        {/* Recent Alerts / Quick Insight */}
        <Card className="border-none shadow-md bg-card/60 backdrop-blur-md">
            <CardHeader>
                <CardTitle className="text-lg font-display flex items-center gap-2">
                    <Activity size={18} className="text-primary" />
                    Live Insights
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <InsightItem 
                    icon={<TrendingUp className="text-brand-green" size={16} />} 
                    title="TCS Multi-Year High" 
                    desc="Net margin reached 18.7% in latest quarter."
                />
                <InsightItem 
                    icon={<AlertCircle className="text-brand-yellow" size={16} />} 
                    title="Reliance Debt Warning" 
                    desc="Debt-to-equity ratio trending towards threshold."
                />
                <InsightItem 
                    icon={<Database className="text-primary" size={16} />} 
                    title="System Refresh" 
                    desc="ML models retrained with latest Q3 filings."
                />
            </CardContent>
        </Card>
      </div>

      {/* Top Companies Table */}
      <Card className="border-none shadow-md bg-card/60 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-lg font-display">Equity Intelligence Grid</CardTitle>
          <CardDescription>Financial health screening for top Nifty 100 constituents</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Company</TableHead>
                <TableHead>Sector</TableHead>
                <TableHead>Health Score</TableHead>
                <TableHead>Growth (CAGR)</TableHead>
                <TableHead>Leverage (D/E)</TableHead>
                <TableHead className="text-right">Risk</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {analyzedCompanies.map((company) => (
                <TableRow 
                  key={company.id} 
                  className="cursor-pointer transition-colors"
                  onClick={() => onSelectCompany(company)}
                >
                  <TableCell>
                    <div>
                      <p className="font-semibold">{company.name}</p>
                      <p className="text-xs text-muted-foreground">{company.symbol}</p>
                    </div>
                  </TableCell>
                  <TableCell>{company.sector}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-primary" 
                                style={{ width: `${company.analysis.healthScore}%` }}
                            />
                        </div>
                        <span className="font-mono text-sm">{company.analysis.healthScore}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{company.analysis.metrics.cagr3Year}%</TableCell>
                  <TableCell className="font-mono text-sm">{company.analysis.metrics.debtToEquity}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={company.analysis.riskLevel === 'Low' ? 'outline' : company.analysis.riskLevel === 'Moderate' ? 'secondary' : 'destructive'} 
                      className={company.analysis.riskLevel === 'Low' ? 'border-brand-green text-brand-green bg-brand-green/10' : ''}>
                      {company.analysis.riskLevel}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({ title, value, change, trend }: { title: string, value: string, change: string, trend: 'up' | 'down' }) {
  return (
    <Card className="border-none shadow-sm bg-card/40 backdrop-blur-sm">
      <CardContent className="pt-6">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
        <div className="flex items-end justify-between mt-1">
          <h3 className="text-2xl font-bold tracking-tight">{value}</h3>
          <span className={`flex items-center text-xs font-medium ${trend === 'up' ? 'text-brand-green' : 'text-brand-red'}`}>
            {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {change}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

function InsightItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="flex gap-3 items-start p-3 rounded-lg hover:bg-muted/50 transition-colors">
      <div className="mt-1">{icon}</div>
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
