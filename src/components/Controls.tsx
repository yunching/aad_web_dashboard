import React from 'react';
import type { SimulationParams } from '../utils/simulation';
import { Play } from 'lucide-react';

interface ControlsProps {
    params: SimulationParams;
    onChange: (newParams: SimulationParams) => void;
    onSimulate: () => void;
    isSimulating: boolean;
}

export const Controls: React.FC<ControlsProps> = ({ params, onChange, onSimulate, isSimulating }) => {
    const handleChange = (field: keyof SimulationParams, value: number) => {
        onChange({ ...params, [field]: value });
    };

    const formatPercent = (val: number) => `${(val * 100).toFixed(1)}%`;

    return (
        <aside className="controls-sidebar">
            <div className="controls-header">
                <h2>Simulation Settings</h2>
                <p>Adjust parameters to observe monte-carlo style trajectories</p>
            </div>

            <div className="control-group">
                <h3>Investment</h3>
                <div className="input-block">
                    <label className="input-label">
                        <span>Initial Capital ($)</span>
                    </label>
                    <input
                        type="number"
                        value={params.initialInvestment}
                        onChange={(e) => handleChange('initialInvestment', Number(e.target.value))}
                        min={100}
                        step={1000}
                    />
                </div>

                <div className="input-block">
                    <label className="input-label">
                        <span>Time Horizon</span>
                        <span className="input-val">{params.years} yrs</span>
                    </label>
                    <input
                        type="range"
                        min={1} max={50}
                        value={params.years}
                        onChange={(e) => handleChange('years', Number(e.target.value))}
                    />
                </div>
            </div>

            <div className="control-group">
                <h3>Equities Profile</h3>
                <div className="input-block">
                    <label className="input-label">
                        <span>Expected Return</span>
                        <span className="input-val">{formatPercent(params.expectedEquityReturn)}</span>
                    </label>
                    <input
                        type="range"
                        min={0} max={0.2} step={0.005}
                        value={params.expectedEquityReturn}
                        onChange={(e) => handleChange('expectedEquityReturn', Number(e.target.value))}
                    />
                </div>

                <div className="input-block">
                    <label className="input-label">
                        <span>Volatility (Risk)</span>
                        <span className="input-val">{formatPercent(params.equityVolatility)}</span>
                    </label>
                    <input
                        type="range"
                        min={0.01} max={0.4} step={0.01}
                        value={params.equityVolatility}
                        onChange={(e) => handleChange('equityVolatility', Number(e.target.value))}
                    />
                </div>
            </div>

            <div className="control-group">
                <h3>Bonds Profile</h3>
                <div className="input-block">
                    <label className="input-label">
                        <span>Expected Return</span>
                        <span className="input-val">{formatPercent(params.expectedBondReturn)}</span>
                    </label>
                    <input
                        type="range"
                        min={0} max={0.15} step={0.005}
                        value={params.expectedBondReturn}
                        onChange={(e) => handleChange('expectedBondReturn', Number(e.target.value))}
                    />
                </div>

                <div className="input-block">
                    <label className="input-label">
                        <span>Volatility (Risk)</span>
                        <span className="input-val">{formatPercent(params.bondVolatility)}</span>
                    </label>
                    <input
                        type="range"
                        min={0.01} max={0.2} step={0.01}
                        value={params.bondVolatility}
                        onChange={(e) => handleChange('bondVolatility', Number(e.target.value))}
                    />
                </div>
            </div>

            <div className="control-group">
                <h3>Portfolio Correlation</h3>
                <div className="input-block">
                    <label className="input-label">
                        <span>Eq / Bd Correlation</span>
                        <span className="input-val">{params.correlation.toFixed(2)}</span>
                    </label>
                    <input
                        type="range"
                        min={-1} max={1} step={0.05}
                        value={params.correlation}
                        onChange={(e) => handleChange('correlation', Number(e.target.value))}
                    />
                </div>
            </div>

            <button
                className="btn-simulate"
                onClick={onSimulate}
                disabled={isSimulating}
            >
                {isSimulating ? (
                    <>
                        <div className="spinner"><Play size={20} /></div>
                        Simulating...
                    </>
                ) : (
                    <>
                        <Play size={20} />
                        Run Simulation
                    </>
                )}
            </button>
        </aside>
    );
};
