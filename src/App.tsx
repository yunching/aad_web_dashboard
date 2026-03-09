import { useState, useEffect, useCallback } from 'react';
import type { SimulationParams, YearResults } from './utils/simulation';
import { simulatePortfolio } from './utils/simulation';
import { Dashboard } from './components/Dashboard';
import { Controls } from './components/Controls';
import './index.css';

const DEFAULT_PARAMS: SimulationParams = {
  initialInvestment: 100000,
  expectedEquityReturn: 0.08,
  expectedBondReturn: 0.03,
  equityVolatility: 0.16,
  bondVolatility: 0.06,
  correlation: 0.1,
  years: 30,
};

function App() {
  const [params, setParams] = useState<SimulationParams>(DEFAULT_PARAMS);
  const [data, setData] = useState<YearResults[]>([]);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const runSimulation = useCallback(() => {
    setIsSimulating(true);

    // Slight timeout to allow UI to show loading state
    setTimeout(() => {
      const results = simulatePortfolio(params);
      setData(results);
      setIsSimulating(false);
    }, 300);
  }, [params]);

  // Run initial simulation on mount
  useEffect(() => {
    runSimulation();
  }, [runSimulation]);

  return (
    <div className="app-layout">
      <Controls
        params={params}
        onChange={setParams}
        onSimulate={runSimulation}
        isSimulating={isSimulating}
      />

      <main className="main-content">
        {data.length > 0 && (
          <Dashboard data={data} params={params} />
        )}
      </main>
    </div>
  );
}

export default App;
