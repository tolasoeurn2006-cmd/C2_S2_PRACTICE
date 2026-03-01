import { useState } from 'react'
import './App.css'

const Avatar = ({ config }) => {
  return (
    <div className="p-2 border">
      <h3>Username: {config.username}</h3>
      <p>Status: {config.status}</p>
    </div>
  );
};

const UserProfile = ({ config }) => {
  return <Avatar config={config} />;
};

const Sidebar = ({ config }) => {
  return <UserProfile config={config} />;
};

const Dashboard = ({ config }) => {
  return <Sidebar config={config} />;
};

function App() {
  const [userConfig] = useState({
    username: "DevMaster",
    status: "Online",
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Prop Drilling Example</h2>
      <Dashboard config={userConfig} />
    </div>
  );
}

export default App;
