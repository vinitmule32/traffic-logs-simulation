import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [logs, setLogs] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  const fetchLogs = async () => {
    try {
      const res = await axios.get('/api/traffic');
      setLogs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const startSimulation = async () => {
    await axios.post('/api/traffic/start');
    setIsRunning(true);
  };

  const stopSimulation = async () => {
    await axios.post('/api/traffic/stop');
    setIsRunning(false);
  };

  const clearLogs = async () => {
    await axios.delete('/api/traffic/clear');
    fetchLogs();
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div className="container">
      <div style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
        <button onClick={startSimulation} disabled={isRunning}>Start</button>
        <button onClick={stopSimulation} disabled={!isRunning}>Stop</button>
        <button onClick={clearLogs}>Clear Logs</button>
      </div>

      <h3>Traffic Logs</h3>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Source IP</th>
              <th>Destination IP</th>
              <th>Protocol</th>
              <th>Bandwidth (MB)</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(log => (
              <tr key={log._id}>
                <td>{log.sourceIP}</td>
                <td>{log.destinationIP}</td>
                <td>{log.protocol}</td>
                <td>{log.bandwidthUsed}</td>
                <td>{new Date(log.timestamp).toLocaleTimeString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;