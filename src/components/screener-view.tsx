import * as React from "react";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "./ui/table";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { 
  NIFTY_100_SAMPLE, 
  Company, 
  calculateHealthScore 
} from "../lib/intelligence";
import { Search, Filter, ArrowUpDown, ChevronRight } from "lucide-react";

export function ScreenerView({ onSelectCompany }: { onSelectCompany: (c: Company) => void }) {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedSector, setSelectedSector] = React.useState<string>("All Sectors");
  const [minScore, setMinScore] = React.useState<number>(0);

  const sectors = ["All Sectors", ...new Set(NIFTY_100_SAMPLE.map(c => c.sector))];

  const filteredCompanies = NIFTY_100_SAMPLE.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         c.symbol.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSector = selectedSector === "All Sectors" || c.sector === selectedSector;
    const analysis = calculateHealthScore(c);
    const matchesScore = analysis.healthScore >= minScore;
    
    return matchesSearch && matchesSector && matchesScore;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Search Universe</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <Input 
              placeholder="Search by name or ticker..." 
              className="pl-10 h-11"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="w-full md:w-48 space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Sector</label>
          <DropdownMenu>
            <DropdownMenuTrigger 
              render={
                <Button variant="outline" className="w-full h-11 justify-between">
                  {selectedSector}
                  <Filter size={16} className="ml-2 opacity-50" />
                </Button>
              }
            />
            <DropdownMenuContent align="end" className="w-48">
              {sectors.map(sector => (
                <DropdownMenuItem key={sector} onClick={() => setSelectedSector(sector)}>
                  {sector}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="w-full md:w-48 space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Min Health Score</label>
          <DropdownMenu>
            <DropdownMenuTrigger 
              render={
                <Button variant="outline" className="w-full h-11 justify-between">
                  {minScore}+ Score
                  <ArrowUpDown size={16} className="ml-2 opacity-50" />
                </Button>
              }
            />
            <DropdownMenuContent align="end" className="w-48">
              {[0, 30, 50, 70, 85].map(score => (
                <DropdownMenuItem key={score} onClick={() => setMinScore(score)}>
                  {score}+ Score
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden bg-white/50 backdrop-blur-sm">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="font-bold">Company</TableHead>
              <TableHead className="font-bold">Sector</TableHead>
              <TableHead className="font-bold text-right">Health Score</TableHead>
              <TableHead className="font-bold text-right">Risk Profile</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCompanies.length > 0 ? (
              filteredCompanies.map((c) => {
                const analysis = calculateHealthScore(c);
                return (
                  <TableRow 
                    key={c.id} 
                    className="hover:bg-muted/30 cursor-pointer transition-colors"
                    onClick={() => onSelectCompany(c)}
                  >
                    <TableCell>
                      <div className="font-medium">{c.name}</div>
                      <div className="text-xs text-muted-foreground font-mono">{c.symbol}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-normal">{c.sector}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className={`font-mono font-bold ${
                        analysis.healthScore > 75 ? 'text-green-600' : 
                        analysis.healthScore > 50 ? 'text-amber-600' : 'text-red-600'
                      }`}>
                        {analysis.healthScore}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge className={
                        analysis.riskLevel === 'Low' ? 'bg-green-100 text-green-700 hover:bg-green-100 border-none' :
                        analysis.riskLevel === 'Moderate' ? 'bg-amber-100 text-amber-700 hover:bg-amber-100 border-none' :
                        'bg-red-100 text-red-700 hover:bg-red-100 border-none'
                      }>
                        {analysis.riskLevel}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <ChevronRight size={16} className="text-muted-foreground" />
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="h-64 text-center">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Search size={32} strokeWidth={1.5} />
                    <p>No companies match your filters</p>
                    <Button variant="link" onClick={() => {setSearchTerm(""); setSelectedSector("All Sectors"); setMinScore(0);}}>Reset Filters</Button>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
