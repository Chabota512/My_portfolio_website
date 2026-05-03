import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { portfolioData as defaults } from "@/data/portfolioData";

type PortfolioData = Record<string, unknown>;

const PortfolioDataContext = createContext<PortfolioData>(defaults as unknown as PortfolioData);

export function PortfolioDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioData>(defaults as unknown as PortfolioData);

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((d: PortfolioData) => setData(d))
      .catch(() => {});
  }, []);

  return (
    <PortfolioDataContext.Provider value={data}>
      {children}
    </PortfolioDataContext.Provider>
  );
}

export function usePortfolioContent(): PortfolioData {
  return useContext(PortfolioDataContext);
}
