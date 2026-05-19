import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Copy, ShieldCheck, Key, Lock, Globe } from "lucide-react";
import { Button } from "./ui/button";

export function PartnerAPIPortal() {
  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-display font-bold">Partner API & Security</h1>
        <p className="text-muted-foreground">High-performance programmatic access for institutional partners.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 border-none shadow-md bg-card/60 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="text-primary" size={20} />
                HMAC-SHA256 Authentication
            </CardTitle>
            <CardDescription>All requests must be signed using your partner secret key.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="bg-muted/50 p-4 rounded-lg font-mono text-xs space-y-2 overflow-x-auto">
               <p className="text-primary font-bold">// Implementation Example (Node.js)</p>
               <p>const crypto = require('crypto');</p>
               <p>const partnerId = 'PARTNER_001';</p>
               <p>const secret = 'YOUR_SECRET_KEY';</p>
               <p>const timestamp = Math.floor(Date.now() / 1000);</p>
               <p>const payload = `${" partnerId "}:${" timestamp "}:${" JSON.stringify(body) "}`;</p>
               <p>const signature = crypto.createHmac('sha256', secret).update(payload).digest('hex');</p>
             </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-primary text-primary-foreground">
          <CardHeader>
            <CardTitle className="text-lg">Your Credentials</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold opacity-70">Partner ID</p>
                <div className="flex items-center justify-between bg-white/10 p-2 rounded">
                    <span className="font-mono text-xs">P_NIFTY_7721</span>
                    <Copy size={14} className="cursor-pointer" />
                </div>
            </div>
            <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold opacity-70">Secret Key</p>
                <div className="flex items-center justify-between bg-white/10 p-2 rounded">
                    <span className="font-mono text-xs">••••••••••••••••</span>
                    <Lock size={14} className="cursor-pointer" />
                </div>
            </div>
            <Button variant="secondary" className="w-full mt-4 bg-white text-primary hover:bg-white/90">
                Rotate Secret
            </Button>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-xl font-display font-bold mt-8">Endpoints</h2>
      <div className="grid grid-cols-1 gap-4">
        <APIEndpoint 
            method="GET" 
            path="/api/partner/v1/companies" 
            desc="Fetch all Nifty 100 constituents with real-time health scores."
        />
        <APIEndpoint 
            method="GET" 
            path="/api/partner/v1/scores/{symbol}" 
            desc="Retrieve raw ML analytical outputs and anomaly data for a specific symbol."
        />
        <APIEndpoint 
            method="POST" 
            path="/api/partner/v1/screener" 
            desc="Query companies using complex multi-metric filters."
        />
      </div>
    </div>
  );
}

function APIEndpoint({ method, path, desc }: { method: string, path: string, desc: string }) {
  return (
    <Card className="border-none shadow-sm bg-card/40 backdrop-blur-sm">
      <CardContent className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
           <Badge variant="outline" className={`${method === 'GET' ? 'border-brand-green text-brand-green' : 'border-primary text-primary'} font-mono`}>
             {method}
           </Badge>
           <div>
             <p className="text-sm font-mono font-bold">{path}</p>
             <p className="text-xs text-muted-foreground mt-1">{desc}</p>
           </div>
        </div>
        <Button variant="ghost" size="sm" className="gap-2">
            Details
        </Button>
      </CardContent>
    </Card>
  );
}
