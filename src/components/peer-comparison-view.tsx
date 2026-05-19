import * as React from "react";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
} from "./ui/card";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  Cell
} from "recharts";
import { 
  NIFTY_100_SAMPLE, 
  calculateHealthScore 
} from "../lib/intelligence";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { ArrowLeftRight, TrendingUp, ShieldAlert, Zap } from "lucide-react";

export function PeerComparisonView() {
  const [selectedSymbol, setSelectedSymbol] = React.useState(NIFTY_100_SAMPLE[0].symbol);
  
  const selectedCompany = NIFTY_100_SAMPLE.find(c => c.symbol === selectedSymbol)!;
  const selectedAnalysis = calculateHealthScore(selectedCompany);
  
  // Calculate Sector Averages
  const sectorPeers = NIFTY_100_SAMPLE.filter(c => c.sector === selectedCompany.sector);
  const peerAnalyses = sectorPeers.map(p => calculateHealthScore(p));
  
  const sectorAvgScore = Math.round(peerAnalyses.reduce((acc, p) => acc + p.healthScore, 0) / peerAnalyses.length);
  const sectorAvgROE = Number((peerAnalyses.reduce((acc, p) => acc + p.metrics.roe, 0) / peerAnalyses.length).toFixed(2));
  const sectorAvgDebt = Number((peerAnalyses.reduce((acc, p) => acc + p.metrics.debtToEquity, 0) / peerAnalyses.length).toFixed(2));

  const comparisonData = [
    {
      name: 'Health Score',
      [selectedSymbol]: selectedAnalysis.healthScore,
      'Sector Avg': sectorAvgScore,
    },
    {
      name: 'ROE (%)',
      [selectedSymbol]: selectedAnalysis.metrics.roe,
      'Sector Avg': sectorAvgROE,
    },
    {
      name: 'Debt/Equity',
      [selectedSymbol]: selectedAnalysis.metrics.debtToEquity,
      'Sector Avg': sectorAvgDebt,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-display font-bold">Peer Benchmarking</h2>
          <p className="text-muted-foreground">Compare fundamentals against {selectedCompany.sector} sector peers</p>
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger 
            render={
              <Button variant="outline" className="min-w-[200px] justify-between">
                {selectedCompany.name}
                <ArrowLeftRight size={16} className="ml-2 opacity-50" />
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="w-[250px]">
            {NIFTY_100_SAMPLE.map(c => (
              <DropdownMenuItem key={c.symbol} onClick={() => setSelectedSymbol(c.symbol)}>
                {c.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-sm bg-white/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg">Metric Comparison</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f3f4f6'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Legend />
                <Bar dataKey={selectedSymbol} fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                <Bar dataKey="Sector Avg" fill="#94a3b8" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-primary text-primary-foreground overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <TrendingUp size={80} />
            </div>
            <CardHeader className="pb-2">
              <p className="text-xs uppercase font-bold tracking-widest opacity-70 italic">Performance Delta</p>
              <CardTitle className="text-3xl font-display">
                {selectedAnalysis.healthScore > sectorAvgScore ? '+' : ''}
                {Math.round(((selectedAnalysis.healthScore - sectorAvgScore) / sectorAvgScore) * 100)}%
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm opacity-90">
                {selectedCompany.symbol} is performing {selectedAnalysis.healthScore > sectorAvgScore ? 'above' : 'below'} the average 
                {selectedCompany.sector} sector health baseline.
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white/50 backdrop-blur-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <Zap size={14} /> Efficient Peers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {sectorPeers.sort((a,b) => calculateHealthScore(b).healthScore - calculateHealthScore(a).healthScore).slice(0,3).map(peer => (
                <div key={peer.id} className="flex items-center justify-between border-b last:border-0 pb-2">
                  <div>
                    <p className="text-sm font-medium">{peer.name}</p>
                    <p className="text-[10px] text-muted-foreground font-mono">{peer.symbol}</p>
                  </div>
                  <div className="text-sm font-mono font-bold text-primary">
                    {calculateHealthScore(peer).healthScore}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
