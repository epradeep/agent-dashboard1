export type AgentStatus = "Running" | "Stopped" | "Loading" | "Error";

export interface Agent {
  id: number;
  name: string;
  status: AgentStatus;
  uptime: number;
  tasksCompleted: number;
  dpiScore: number;
}
