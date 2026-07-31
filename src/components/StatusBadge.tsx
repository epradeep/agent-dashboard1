import type { AgentStatus } from "../types/agent";

interface StatusBadgeProps {
  status: AgentStatus;
}
const statusStyles: Record<AgentStatus, string> = {
  Running: "bg-green-100 text-green-700",
  Stopped: "bg-gray-100 text-gray-700",
  Loading: "bg-yellow-100 text-yellow-700",
  Error: "bg-red-100 text-red-700",
};
const StatusBadge = ({ status }: StatusBadgeProps) => {
  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-medium ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
