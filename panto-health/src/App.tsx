import { useState, useEffect } from 'react';
import { ChartWrapper } from './components/ChartWrapper';
import type { ChartData } from './data/types';

function App() {
  const [charts, setCharts] = useState<ChartData[]>([]);

  useEffect(() => {
    fetch('/data.json')
      .then((res) => res.json())
      .then(setCharts)
      .catch((err) => console.error('Failed to load data.json', err));
  }, []);

  return (
    <div>
      {charts.map((chart, i) => (
        <ChartWrapper key={i} chart={chart} />
      ))}
    </div>
  );
}

export default App;
