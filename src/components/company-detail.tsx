import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";
import { 
  Company, 
  calculateHealthScore 
} from "@/src/lib/intelligence";
import { 
  CheckCircle2, 
  XCircle, 
  TrendingUp, 
  ShieldAlert,
  ArrowLeft
} from "lucide-react";
import { Button } from "./ui/button";

export function CompanyDetail({ company, onBack }: { company: Company, onBack: () => void }) {
  const analysis = calculateHealthScore(company);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <Button variant="ghost" className="mb-4 gap-2" onClick={onBack}>
        <ArrowLeft size={16} /> Back to Dashboard
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Header Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-display font-bold">{company.name}</h1>
                <Badge variant="outline" className="text-primary border-primary">{company.symbol}</Badge>
              </div>
              <p className="text-muted-foreground mt-1">{company.sector} • Headquarters in India</p>
            </div>
            <div className="flex items-center gap-3">
               <Badge className={analysis.healthScore > 70 ? 'bg-brand-green' : analysis.healthScore > 40 ? 'bg-brand-yellow' : 'bg-brand-red'}>
                 Health Score: {analysis.healthScore}
               </Badge>
               <Badge variant="secondary" className="uppercase tracking-widest text-[10px] font-bold">
                 {analysis.riskLevel} Risk
               </Badge>
            </div>
          </div>

          <Card className="border-none shadow-md bg-card/60 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-lg font-display">Business Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {company.description}
              </p>
            </CardContent>
          </Card>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricBox label="ROE" value={`${analysis.metrics.roe}%`} status="good" />
            <MetricBox label="D/E Ratio" value={analysis.metrics.debtToEquity.toString()} status={analysis.metrics.debtToEquity < 1 ? "good" : "warning"} />
            <MetricBox label="CAGR (3Y)" value={`${analysis.metrics.cagr3Year}%`} status="good" />
            <MetricBox label="Current Ratio" value={analysis.metrics.currentRatio.toString()} status="good" />
          </div>
        </div>

        {/* Health Gauge & Pros/Cons */}
        <div className="space-y-6">
           <Card className="border-none shadow-md bg-card/60 backdrop-blur-md">
              <CardHeader className="text-center">
                <CardTitle className="text-md font-display">ML Intelligence Output</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <div className="relative w-40 h-40 flex items-center justify-center">
                   <svg className="w-full h-full -rotate-90">
                      <circle 
                        cx="80" cy="80" r="70" 
                        fill="transparent" 
                        stroke="currentColor" 
                        strokeWidth="10" 
                        className="text-muted/20"
                      />
                      <circle 
                        cx="80" cy="80" r="70" 
                        fill="transparent" 
                        stroke="currentColor" 
                        strokeWidth="12" 
                        strokeDasharray={440}
                        strokeDashoffset={440 - (440 * analysis.healthScore) / 100}
                        strokeLinecap="round"
                        className={analysis.healthScore > 70 ? 'text-brand-green' : analysis.healthScore > 40 ? 'text-brand-yellow' : 'text-brand-red'}
                      />
                   </svg>
                   <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-bold font-mono">{analysis.healthScore}</span>
                      <span className="text-[10px] uppercase text-muted-foreground font-semibold">Health Score</span>
                   </div>
                </div>
              </CardContent>
           </Card>

           <Card className="border-none shadow-md bg-card/60 backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-md font-display">Fundamental Analysis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {analysis.pros.map((pro, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 size={16} className="text-brand-green shrink-0" />
                    <span>{pro}</span>
                  </div>
                ))}
                {analysis.cons.map((con, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <XCircle size={16} className="text-brand-red shrink-0" />
                    <span>{con}</span>
                  </div>
                ))}
              </CardContent>
           </Card>
        </div>
      </div>

      {/* Financial Charts Section */}
      <Tabs defaultValue="revenue" className="w-full">
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="revenue">Revenue & Profit</TabsTrigger>
          <TabsTrigger value="balance">Assets vs Liabilities</TabsTrigger>
          <TabsTrigger value="cash">Cash Flow Trend</TabsTrigger>
        </TabsList>
        <TabsContent value="revenue" className="pt-4">
           <Card className="border-none shadow-md bg-card/60 backdrop-blur-md p-6 h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={company.financials}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                  <XAxis dataKey="year" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenue" stroke="var(--primary)" fillOpacity={1} fill="url(#colorRevenue)" />
                  <Line type="monotone" dataKey="netProfit" stroke="var(--brand-green)" strokeWidth={3} dot={{ r: 4 }} />
                </AreaChart>
              </ResponsiveContainer>
           </Card>
        </TabsContent>
        <TabsContent value="balance" className="pt-4">
           <Card className="border-none shadow-md bg-card/60 backdrop-blur-md p-6 h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={company.financials}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                  <XAxis dataKey="year" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Bar dataKey="assets" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="liabilities" fill="var(--brand-red)" radius={[4, 4, 0, 0]} opacity={0.7} />
                </BarChart>
              </ResponsiveContainer>
           </Card>
        </TabsContent>
        <TabsContent value="cash" className="pt-4">
           <Card className="border-none shadow-md bg-card/60 backdrop-blur-md p-6 h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={company.financials}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                  <XAxis dataKey="year" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Line type="stepAfter" dataKey="cashFlow" stroke="var(--brand-green)" strokeWidth={4} />
                </LineChart>
              </ResponsiveContainer>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function MetricBox({ label, value, status }: { label: string, value: string, status: 'good' | 'warning' | 'neutral' }) {
  return (
    <div className="bg-card/40 border border-border/50 p-4 rounded-xl flex flex-col gap-1">
      <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">{label}</span>
      <span className={`text-xl font-bold font-mono ${status === 'good' ? 'text-brand-green' : status === 'warning' ? 'text-brand-yellow' : ''}`}>
        {value}
      </span>
    </div>
  );
}
