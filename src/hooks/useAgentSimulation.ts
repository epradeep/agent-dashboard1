import { useEffect, useState } from "react";
import { agents as mockAgents } from "../data/mockAgents";
import type { Agent, AgentStatus } from "../types/agent";

const statuses: AgentStatus[] = ["Running", "Stopped", "Loading", "Error"];

export const useAgentSimulation = () => {
  const [agents, setAgents] = useState<Agent[]>(mockAgents);
  const [error, setError] = useState<string | null>(null);

  // Real-time Simulation every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setAgents((prevAgents) => {
        const randomIndex = Math.floor(Math.random() * prevAgents.length);
        // console.log(randomIndex);
        return prevAgents.map((agent, index) => {
          if (index !== randomIndex) {
            return agent;
          }

          return {
            ...agent,
            status: statuses[Math.floor(Math.random() * statuses.length)],
            uptime: agent.uptime + 3,
            tasksCompleted:
              agent.tasksCompleted + Math.floor(Math.random() * 3),
            dpiScore: Math.max(
              0,
              Math.min(
                100,
                agent.dpiScore + Math.floor(Math.random() * 11) - 5,
              ),
            ),
          };
        });
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const retry = async () => {
    setError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Simulate API failure
      const shouldFail = false;

      if (shouldFail) {
        throw new Error("Unable to reload agents");
      }

      setAgents(mockAgents);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reload agents");
    }
  };

  return {
    agents,
    error,
    retry,
  };
};
