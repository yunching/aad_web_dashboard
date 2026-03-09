import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';
import { TrendingUp, Activity, DollarSign } from 'lucide-react';
import type { YearResults, SimulationParams } from '../utils/simulation';

interface DashboardProps {
    data: YearResults[];
    params: SimulationParams;
}

const formatCurrency = (value: number) => {
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    if (value >= 1e3) return `$${(value / 1e3).toFixed(2)}K`;
    return `$${value.toFixed(0)}`;
};

export const Dashboard: React.FC<DashboardProps> = ({ data, params }) => {
    const finalYear = data[data.length - 1];
    const initialValue = params.initialInvestment;

    const calculateCAGR = (finalVal: number) => {
        return (Math.pow(finalVal / initialValue, 1 / params.years) - 1) * 100;
    };

    const final6040 = finalYear.portfolio6040;
    const cagr6040 = calculateCAGR(final6040);

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Portfolio Performance Simulator</h1>
                <p className="subtitle">Visualizing 60/40 Equity/Bond Allocation vs Benchmarks</p>
            </header>

            <div className="summary-cards">
                <div className="card glass-panel">
                    <div className="card-icon"><DollarSign size={24} /></div>
                    <div className="card-content">
                        <h3>Final Value (60/40)</h3>
                        <p className="value highlight">{formatCurrency(final6040)}</p>
                        <p className="meta">Initial: {formatCurrency(initialValue)}</p>
                    </div>
                </div>

                <div className="card glass-panel">
                    <div className="card-icon"><TrendingUp size={24} /></div>
                    <div className="card-content">
                        <h3>Compound Annual Growth</h3>
                        <p className="value">{cagr6040.toFixed(2)}%</p>
                        <p className="meta">Over {params.years} Years</p>
                    </div>
                </div>

                <div className="card glass-panel">
                    <div className="card-icon"><Activity size={24} /></div>
                    <div className="card-content">
                        <h3>All Equity End Value</h3>
                        <p className="value">{formatCurrency(finalYear.allEquity)}</p>
                        <p className="meta">CAGR: {calculateCAGR(finalYear.allEquity).toFixed(2)}%</p>
                    </div>
                </div>
            </div>

            <div className="chart-section glass-panel">
                <div className="chart-header">
                    <h2>Growth Trajectory</h2>
                    <div className="chart-actions">
                        <span className="badge">Simulated</span>
                    </div>
                </div>
                <div className="chart-container">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                            <XAxis
                                dataKey="year"
                                stroke="#888"
                                tick={{ fill: '#888' }}
                                tickLine={false}
                            />
                            <YAxis
                                tickFormatter={(val: any) => `$${(val / 1000).toFixed(0)}k`}
                                stroke="#888"
                                tick={{ fill: '#888' }}
                                tickLine={false}
                                axisLine={false}
                            />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'rgba(20, 20, 30, 0.9)', border: '1px solid #333', borderRadius: '8px' }}
                                itemStyle={{ color: '#fff' }}
                                formatter={(value: any) => [formatCurrency(Number(value) || 0), undefined]}
                                labelStyle={{ color: '#aaa', marginBottom: '8px' }}
                                labelFormatter={(label: any) => `Year ${label}`}
                            />
                            <Legend wrapperStyle={{ paddingTop: '20px' }} />
                            <Line
                                type="monotone"
                                name="60/40 Portfolio"
                                dataKey="portfolio6040"
                                stroke="#10b981"
                                strokeWidth={3}
                                dot={false}
                                activeDot={{ r: 8 }}
                            />
                            <Line
                                type="monotone"
                                name="100% Equities"
                                dataKey="allEquity"
                                stroke="#3b82f6"
                                strokeWidth={2}
                                strokeDasharray="5 5"
                                dot={false}
                            />
                            <Line
                                type="monotone"
                                name="100% Bonds"
                                dataKey="allBonds"
                                stroke="#6366f1"
                                strokeWidth={2}
                                strokeDasharray="5 5"
                                dot={false}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};
