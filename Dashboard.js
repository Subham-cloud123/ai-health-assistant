import React, { useState, useEffect } from 'react';
function Dashboard() {
  const [logs, setLogs] = useState([]);
  const [ai, setAi] = useState('');
  useEffect(() => {
    fetch('http://localhost:5000/api/health').then(res => res.json()).then(data => setLogs(data));
    fetch('http://localhost:5000/api/health/ai').then(res => res.json()).then(data => setAi(data.suggestion));
  }, []);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="mb-4">AI Suggestion: {ai}</div>
      <table className="table-auto border">
        <thead><tr><th>Date</th><th>Calories</th><th>Steps</th><th>Water (L)</th></tr></thead>
        <tbody>{logs.map(log => <tr key={log.date}><td>{log.date}</td><td>{log.calories}</td><td>{log.steps}</td><td>{log.water}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
export default Dashboard;