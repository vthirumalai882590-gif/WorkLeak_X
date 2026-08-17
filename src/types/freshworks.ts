export interface FreshworksTicket {
  id: number;
  subject: string;
  description_text: string;
  status: number; // 2: Open, 3: Pending, 4: Resolved, 5: Closed
  priority: number; // 1: Low, 2: Medium, 3: High, 4: Urgent
  source: number; // 1: Email, 2: Portal, 3: Phone, 7: Chat
  responder_id?: number | null;
  group_id?: number | null;
  department_id?: number | null;
  requester_id: number;
  requester_email?: string;
  requester_name?: string;
  created_at: string;
  updated_at: string;
  type?: string;
  custom_fields?: Record<string, unknown>;
  fr_escalated?: boolean;
  spam?: boolean;
  tags?: string[];
}

export interface FreshworksTicketActivity {
  id: number;
  ticket_id: number;
  actor_id: number;
  actor_name: string;
  action_type: "status_change" | "reassignment" | "priority_change" | "note_added" | "sla_breach";
  old_value?: string;
  new_value?: string;
  created_at: string;
  notes?: string;
}

export interface FreshworksAgentStudioAction {
  actionName: string;
  description: string;
  category: "employee_experience" | "friction_detection" | "orchestration";
  inputSchema: Record<string, unknown>;
  outputSchema: Record<string, unknown>;
  endpoint: string;
  method: "POST" | "GET";
}
