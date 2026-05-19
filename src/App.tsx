/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { MainLayout } from "./components/layout";
import { Dashboard } from "./components/dashboard-view";
import { CompanyDetail } from "./components/company-detail";
import { PartnerAPIPortal } from "./components/partner-api";
import { ScreenerView } from "./components/screener-view";
import { PeerComparisonView } from "./components/peer-comparison-view";
import { Company, NIFTY_100_SAMPLE } from "./lib/intelligence";
import { useAuth } from "./components/auth-context";
import { Button } from "./components/ui/button";
import { TrendingUp, ShieldCheck } from "lucide-react";

export default function App() {
  const { user, login, guestLogin, loading } = useAuth();
  const [activeTab, setActiveTab] = React.useState<string>("Dashboard");
  const [selectedCompany, setSelectedCompany] = React.useState<Company | null>(null);

  if (loading) return (
    <div className="h-screen w-screen flex items-center justify-center bg-brand-dark">
      <div className="animate-pulse flex flex-col items-center gap-4">
        <TrendingUp className="text-primary w-12 h-12" />
        <p className="text-white/50 animate-bounce font-mono text-xs uppercase tracking-widest">Initializing Neural Network...</p>
      </div>
    </div>
  );

  if (!user) return (
    <div className="h-screen w-screen flex items-center justify-center bg-brand-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,#3b82f6,transparent)]" />
      </div>
      
      <div className="max-w-md w-full p-8 text-center space-y-8 relative z-10">
        <div className="flex flex-col items-center gap-4">
          <div className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center shadow-2xl shadow-primary/20 rotate-3">
             <TrendingUp className="text-white w-10 h-10" />
          </div>
          <div>
            <h1 className="text-3xl font-display font-bold text-white tracking-tight">Nifty 100</h1>
            <p className="text-primary font-mono text-xs tracking-[0.2em] font-bold uppercase mt-1">Financial Intelligence</p>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-xl space-y-4">
          <p className="text-white/70 text-sm leading-relaxed mb-4">
            Enterprise-grade analytics, ML performance scoring, and secure partner APIs for the Nifty 100 index.
          </p>
          <Button onClick={login} className="w-full h-12 text-lg font-semibold bg-white text-black hover:bg-white/90">
            Sign in with Intelligence Partner
          </Button>
          <Button onClick={guestLogin} variant="ghost" className="w-full text-white/50 hover:text-white hover:bg-white/5">
            Continue as Guest (Read-Only)
          </Button>
          <div className="flex items-center gap-2 justify-center text-[10px] text-white/30 uppercase font-bold tracking-widest pt-4">
            <ShieldCheck size={12} />
            HMAC Secured Network
          </div>
        </div>
      </div>
    </div>
  );

  const handleSelectCompany = (c: Company) => {
    setSelectedCompany(c);
    setActiveTab("Company");
  };

  const handleNav = (tab: string) => {
    setActiveTab(tab);
    if (tab === "Dashboard" || tab === "Screener") {
      setSelectedCompany(null);
    }
  };

  return (
    <MainLayout activeTab={activeTab} onNav={handleNav}>
      {activeTab === "Company" && selectedCompany ? (
        <CompanyDetail 
          company={selectedCompany} 
          onBack={() => handleNav("Dashboard")} 
        />
      ) : activeTab === "Partner API" ? (
        <PartnerAPIPortal />
      ) : activeTab === "Screener" ? (
        <ScreenerView onSelectCompany={handleSelectCompany} />
      ) : activeTab === "Peer Comparison" ? (
        <PeerComparisonView />
      ) : (
        <Dashboard onSelectCompany={handleSelectCompany} />
      )}
    </MainLayout>
  );
}
