import type { Agent } from "../types/agent";
import AgentCard from "./AgentCard";

interface AgentListProps {
  agents: Agent[];
}
const AgentList = ({ agents }: AgentListProps) => {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {agents.map((agent) => (
        <AgentCard key={agent.id} agent={agent} />
      ))}
    </div>
  );
};

export default AgentList;
