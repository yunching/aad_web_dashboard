import { describe, it, expect } from 'vitest';
import { simulatePortfolio } from './simulation';
import type { SimulationParams } from './simulation';

describe('simulatePortfolio', () => {
    const defaultParams: SimulationParams = {
        initialInvestment: 100000,
        expectedEquityReturn: 0.08,
        expectedBondReturn: 0.04,
        equityVolatility: 0.15,
        bondVolatility: 0.05,
        correlation: 0.1,
        years: 10,
    };

    it('should return exactly total years + 1 data points (year 0 to N)', () => {
        const results = simulatePortfolio(defaultParams);
        expect(results.length).toBe(11);
        expect(results[0].year).toBe(0);
        expect(results[10].year).toBe(10);
    });

    it('initial year should match initial investment for all portfolios', () => {
        const results = simulatePortfolio(defaultParams);
        const initial = results[0];

        expect(initial.portfolio6040).toBe(100000);
        expect(initial.allEquity).toBe(100000);
        expect(initial.allBonds).toBe(100000);
    });

    it('should generate non-zero simulated trajectories', () => {
        const results = simulatePortfolio(defaultParams);
        const finalYear = results[results.length - 1];

        expect(finalYear.portfolio6040).not.toBe(100000);
        expect(finalYear.allEquity).not.toBe(100000);
        expect(finalYear.allBonds).not.toBe(100000);

        // Ensure things didn't completely blow up (just a sanity bound check)
        expect(finalYear.portfolio6040).toBeGreaterThan(0);
        expect(finalYear.allEquity).toBeGreaterThan(0);
        expect(finalYear.allBonds).toBeGreaterThan(0);
    });
});
