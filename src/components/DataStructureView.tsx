import React from 'react';
import { AlgorithmState } from '../types/algorithms';

interface DataStructureViewProps {
  state: AlgorithmState;
  adjacencyList: Map<string, string[]>;
}

const DataStructureView: React.FC<DataStructureViewProps> = ({ state, adjacencyList }) => {
  return (
    <div className="space-y-4">
      {/* Adjacency List */}
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-4">
        <h3 className="text-lg font-bold mb-3 text-emerald-400">Adjacency List</h3>
        <div className="space-y-1 max-h-32 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800">
          {Array.from(adjacencyList.entries()).map(([node, neighbors]) => (
            <div key={node} className="bg-slate-800 rounded-lg p-2">
              <span className="text-emerald-400 font-mono text-sm">{node}</span>
              <span className="text-slate-400"> → </span>
              <span className="text-amber-400 font-mono text-sm">
                [{neighbors.length > 0 ? neighbors.join(', ') : '∅'}]
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Stack */}
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-4">
        <h3 className="text-lg font-bold mb-3 text-emerald-400">Stack (DFS)</h3>
        <div className="space-y-1 max-h-24 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800">
          {state.stack.length === 0 ? (
            <div className="text-slate-500 text-center py-2 text-sm">Empty Stack</div>
          ) : (
            [...state.stack].reverse().map((item, index) => (
              <div key={`${item}-${index}`} className="bg-slate-800 rounded-lg p-2 text-center">
                <span className="text-slate-400 text-xs mr-2">[{state.stack.length - 1 - index}]</span>
                <span className="text-emerald-400 font-mono text-sm">{item}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Queue */}
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-4">
        <h3 className="text-lg font-bold mb-3 text-emerald-400">Queue (BFS)</h3>
        <div className="space-y-1 max-h-24 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800">
          {state.queue.length === 0 ? (
            <div className="text-slate-500 text-center py-2 text-sm">Empty Queue</div>
          ) : (
            state.queue.map((item, index) => (
              <div key={`${item}-${index}`} className="bg-slate-800 rounded-lg p-2 text-center">
                <span className="text-slate-400 text-xs mr-2">[{index}]</span>
                <span className="text-amber-400 font-mono text-sm">{item}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Risk Scores Hash Map */}
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-4">
        <h3 className="text-lg font-bold mb-3 text-emerald-400">Risk Scores (Hash Map)</h3>
        <div className="space-y-1 max-h-32 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800">
          {Array.from(state.riskScores.entries()).map(([node, score]) => (
            <div key={node} className="bg-slate-800 rounded-lg p-2">
              <span className="text-emerald-400 font-mono text-sm">{node}</span>
              <span className="text-slate-400"> → </span>
              <span className="text-amber-400 font-mono text-sm font-bold">{score.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Max Heap - Top Risky Accounts */}
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-4">
        <h3 className="text-lg font-bold mb-3 text-emerald-400">Max Heap - Top 5 Risky Accounts</h3>
        <div className="space-y-1 max-h-32 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800">
          {state.maxHeap.length === 0 ? (
            <div className="text-slate-500 text-center py-2 text-sm">No risk scores calculated</div>
          ) : (
            state.maxHeap.map((item, index) => (
              <div key={item.id} className="bg-slate-800 rounded-lg p-2 flex justify-between items-center">
                <span className="text-red-400 font-mono text-sm">#{index + 1} {item.id}</span>
                <span className="text-amber-400 font-mono text-sm font-bold">{item.score.toFixed(2)}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default DataStructureView;
