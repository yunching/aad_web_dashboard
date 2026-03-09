export interface SimulationParams {
    initialInvestment: number;
    expectedEquityReturn: number; // e.g., 0.08 for 8%
    expectedBondReturn: number;   // e.g., 0.04 for 4%
    equityVolatility: number;     // e.g., 0.15 for 15%
    bondVolatility: number;       // e.g., 0.05 for 5%
    correlation: number;          // e.g., 0.1
    years: number;
}

export interface YearResults {
    year: number;
    portfolio6040: number;
    allEquity: number;
    allBonds: number;
}

// Box-Muller transform for normal distribution
function randomNormal(mean: number, stdDev: number): number {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    const num = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    return num * stdDev + mean;
}

export function simulatePortfolio(params: SimulationParams): YearResults[] {
    const {
        initialInvestment,
        expectedEquityReturn,
        expectedBondReturn,
        equityVolatility,
        bondVolatility,
        correlation,
        years
    } = params;

    const results: YearResults[] = [];

    let val6040 = initialInvestment;
    let valEquity = initialInvestment;
    let valBonds = initialInvestment;

    results.push({ year: 0, portfolio6040: val6040, allEquity: valEquity, allBonds: valBonds });

    for (let y = 1; y <= years; y++) {
        // Generate correlated normal random variables for returns
        const z1 = randomNormal(0, 1);
        const z2 = randomNormal(0, 1);
        const correlatedZ2 = correlation * z1 + Math.sqrt(1 - correlation * correlation) * z2;

        const equityReturn = expectedEquityReturn + equityVolatility * z1;
        const bondReturn = expectedBondReturn + bondVolatility * correlatedZ2;

        // 100% Equity
        valEquity = valEquity * (1 + equityReturn);

        // 100% Bonds
        valBonds = valBonds * (1 + bondReturn);

        // 60/40 Portfolio (rebalanced annually)
        val6040 = val6040 * (0.6 * (1 + equityReturn) + 0.4 * (1 + bondReturn));

        results.push({ year: y, portfolio6040: val6040, allEquity: valEquity, allBonds: valBonds });
    }

    return results;
}
