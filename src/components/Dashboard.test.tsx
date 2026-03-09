import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Dashboard } from './Dashboard';
import type { SimulationParams, YearResults } from '../utils/simulation';

// Mock Recharts to avoid issues with JSDOM and rendering SVG
vi.mock('recharts', async () => {
    const OriginalModule = await vi.importActual('recharts');
    return {
        ...OriginalModule,
        ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
            <div data-testid="responsive-container">{children}</div>
        ),
        LineChart: () => <div data-testid="line-chart" />,
    };
});

describe('Dashboard Component', () => {
    const defaultParams: SimulationParams = {
        initialInvestment: 100000,
        expectedEquityReturn: 0.08,
        expectedBondReturn: 0.04,
        equityVolatility: 0.15,
        bondVolatility: 0.05,
        correlation: 0.1,
        years: 1,
    };

    const mockData: YearResults[] = [
        { year: 0, portfolio6040: 100000, allEquity: 100000, allBonds: 100000 },
        { year: 1, portfolio6040: 105000, allEquity: 108000, allBonds: 104000 }
    ];

    it('renders the dashboard headers and cards', () => {
        render(<Dashboard data={mockData} params={defaultParams} />);

        // Assert header exists
        expect(screen.getByText('Portfolio Performance Simulator')).toBeInTheDocument();

        // Assert final value calculation renders correctly
        expect(screen.getByText('Final Value (60/40)')).toBeInTheDocument();
        // 105000 formatCurrency -> $105.00K
        expect(screen.getByText('$105.00K')).toBeInTheDocument();
    });

    it('renders the chart container', () => {
        render(<Dashboard data={mockData} params={defaultParams} />);
        expect(screen.getByTestId('responsive-container')).toBeInTheDocument();
        expect(screen.getByTestId('line-chart')).toBeInTheDocument();
    });
});
