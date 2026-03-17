import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [data, setData] = useState({
    voltage: "--",
    current: "--",
    power: "--",
  });

  const CHANNEL_ID = "3303835";
  const READ_API_KEY = "N125QU1YRILS62JN";

  const fetchData = async () => {
    try {
      const res = await axios.get(
        `https://api.thingspeak.com/channels/${CHANNEL_ID}/feeds.json?api_key=${READ_API_KEY}&results=1`
      );

      const feed = res.data.feeds[0];

      setData({
        voltage: parseFloat(feed.field1).toFixed(2),
        current: parseFloat(feed.field2).toFixed(2),
        power: parseFloat(feed.field3).toFixed(2),
      });
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000); // refresh every 5s
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>⚡ Energy Monitor</h1>

      <div style={styles.grid}>
        <Card title="Voltage" value={data.voltage} unit="V" color="#4CAF50" />
        <Card title="Current" value={data.current} unit="A" color="#2196F3" />
        <Card title="Power" value={data.power} unit="W" color="#FF9800" />
      </div>
    </div>
  );
}

function Card({ title, value, unit, color }) {
  return (
    <div style={{ ...styles.card, borderTop: `5px solid ${color}` }}>
      <h2>{title}</h2>
      <p style={styles.value}>
        {value} <span style={styles.unit}>{unit}</span>
      </p>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#0f172a",
    color: "white",
    textAlign: "center",
    padding: "40px",
    fontFamily: "Arial",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "30px",
  },
  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  card: {
    background: "#1e293b",
    padding: "25px",
    borderRadius: "16px",
    width: "220px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
  },
  value: {
    fontSize: "2rem",
    fontWeight: "bold",
  },
  unit: {
    fontSize: "1rem",
    opacity: 0.7,
  },
};