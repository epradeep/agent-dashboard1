import { memo } from "react";
import type { Agent } from "../types/agent";
import StatusBadge from "./StatusBadge";
import ProgressBar from "./ProgressBar";
import { formatUpTime } from "../utils/formatTime";

interface AgentCardProps {
  agent: Agent;
}
const AgentCard = ({ agent }: AgentCardProps) => {
  if (!agent) {
    return <div>No agent available</div>;
  }
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">{agent.name}</h2>

        <StatusBadge status={agent.status} />
      </div>

      <div className="space-y-2">
        <p>
          <span className="font-medium">Uptime:</span>{" "}
          {formatUpTime(agent.uptime)}
        </p>

        <p>
          <span className="font-medium">Tasks completed today:</span>{" "}
          {agent.tasksCompleted}
        </p>

        <ProgressBar value={agent.dpiScore} />
      </div>
    </div>
  );
};

export default memo(AgentCard);
