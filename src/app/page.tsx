"use client";

import { useState } from "react";
import Navigation, { TabId } from "@/components/Navigation";
import Hero from "@/components/Hero";
import OverviewSection from "@/components/sections/OverviewSection";
import WaitTimesSection from "@/components/sections/WaitTimesSection";
import ProviderCrisisSection from "@/components/sections/ProviderCrisisSection";
import ProvincialMapSection from "@/components/sections/ProvincialMapSection";
import OpportunitySection from "@/components/sections/OpportunitySection";
import { sources } from "@/data/healthcare-metrics";

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  const renderSection = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewSection />;
      case "wait-times":
        return <WaitTimesSection />;
      case "provider-crisis":
        return <ProviderCrisisSection />;
      case "provincial-map":
        return <ProvincialMapSection />;
      case "opportunity":
        return <OpportunitySection />;
      default:
        return <OverviewSection />;
    }
  };

  return (
    <main className="min-h-screen bg-[#f4f2ed]">
      {/* Hero section - always visible */}
      <Hero />

      {/* Navigation */}
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {renderSection()}
      </div>

      {/* Footer with sources */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* About */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-[#D17134] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">A</span>
                </div>
                <span className="font-semibold text-lg">Arlo Health</span>
              </div>
              <p className="text-gray-400 text-sm">
                Instant healthcare for Canadian families. Connect with providers
                in under 5 minutes.
              </p>
              <a
                href="https://arlohealth.ca"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-[#D17134] hover:text-[#e8875a] text-sm font-medium"
              >
                Visit arlohealth.ca →
              </a>
            </div>

            {/* Data Sources */}
            <div className="lg:col-span-2">
              <h4 className="font-semibold mb-4">Data Sources</h4>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-400">
                {Object.entries(sources).map(([key, source]) => (
                  <div key={key}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      {source.name}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Methodology note */}
            <div>
              <h4 className="font-semibold mb-4">Methodology</h4>
              <p className="text-sm text-gray-400">
                All statistics are sourced from official Canadian health
                organizations and research institutes. Data is current as of
                2024-2025.
              </p>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
            <p>
              © {new Date().getFullYear()} Arlo Health. Data compiled for
              educational purposes. Not medical advice.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
