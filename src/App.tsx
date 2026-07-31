// import "./App.css";
import AgentList from "./components/AgentList";
import Loading from "./components/Loading";
import ErrorState from "./components/ErrorState";
import { useAgentSimulation } from "./hooks/useAgentSimulation";
import { useEffect, useState } from "react";

function App() {
  const { agents, error, retry } = useAgentSimulation();

  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (initialLoading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={retry} />;
  }

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-center text-3xl font-bold text-gray-800 sm:text-4xl">
          Digital Worker Dashboard
        </h1>

        <AgentList agents={agents} />
      </div>
    </main>
  );
}

export default App;
