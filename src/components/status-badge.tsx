//src/components/status-badge.tsx

import { STATUS_LABELS, type PostStatus } from "@/lib/validation";
import { Badge } from "./ui/badge";

const STATUS_COLORS = {
  open: "gray",
  planned: "blue",
  in_progress: "amber",
  done: "green",
} as const;

export function StatusBadge({ status }: { status: PostStatus }) {
  return <Badge color={STATUS_COLORS[status]}>{STATUS_LABELS[status]}</Badge>;
}
