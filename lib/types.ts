export type ContentStatus = 'draft' | 'in_review' | 'published' | 'archived';

export interface Stage {
  id: string;
  key: string;
  title: string;
  description?: string;
  stream: 'pre_arrival' | 'settling' | 'university';
  status: ContentStatus;
  sort_order: number;
  task_count?: number;
}

export interface TaskSummary {
  id: string;
  key: string;
  title: string;
  summary: string;
  stage_key: string;
  stage_title: string;
  province_code: string;
  province: string;
  status: ContentStatus;
  location_mode: 'none' | 'nearby' | 'online';
  sort_order: number;
  checklist_count: number;
  blocks_count: number;
  source_title?: string;
}

export interface ContentBlock {
  id: string;
  type: string;
  data: Record<string, any>;
  sort_order: number;
  status?: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  per_person: boolean;
  sort_order: number;
}

export interface OfficialSource {
  id: string;
  key?: string;
  title: string;
  publisher: string;
  url: string;
  last_verified?: string;
  content_hash?: string;
}

export interface TaskDetail extends TaskSummary {
  why: string[];
  place_category_id?: number;
  blocks: ContentBlock[];
  checklist: ChecklistItem[];
  source?: OfficialSource;
}

export interface Place {
  id: string;
  key: string;
  kind: 'service' | 'explore' | 'community';
  category: string;
  category_key: string;
  name: string;
  city: string;
  address: string;
  lat?: number;
  lng?: number;
  coord_verified: boolean;
  phone?: string;
  website?: string;
  status: ContentStatus;
  linked_tasks?: { id: string; title: string }[];
}

export interface Pathway {
  id: string;
  profession: string;
  noc_code: string;
  category: string;
  province_code: string;
  province: string;
  regulated: boolean;
  regulator?: string;
  status: ContentStatus;
}

export interface Partner {
  id: string;
  name: string;
  registered_ref?: string;
  active: boolean;
  offer_count: number;
}

export interface Offer {
  id: string;
  partner: string;
  title: string;
  category: string;
  city: string;
  code: string;
  link?: string;
  ends_at?: string;
  status: ContentStatus;
}

export interface UserItem {
  id: string;
  username: string;
  email: string;
  admin_role: string;
  is_staff: boolean;
  is_active: boolean;
  date_joined: string;
}

export interface ContentReportItem {
  id: string;
  note: string;
  status: 'open' | 'verified' | 'fixed' | 'dismissed';
  created_at: string;
}

export interface AuditLogItem {
  id: number;
  admin: string;
  entity_type: string;
  action: string;
  created_at: string;
}

export interface DashboardStats {
  registered_users: number;
  admin_staff: number;
  active_journeys: number;
  total_tasks: number;
  published_tasks: number;
  draft_tasks: number;
  in_review_tasks: number;
  archived_tasks: number;
  tasks_completed: number;
  stages_count: number;
  places_count: number;
  pathways_count: number;
  partners_count: number;
  offers_count: number;
  total_reports: number;
  open_reports: number;
}
