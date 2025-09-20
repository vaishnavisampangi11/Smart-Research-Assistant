from datetime import datetime
from typing import Any, Dict, List


class SupabaseService:
	def __init__(self):
		self.reports: List[Dict[str, Any]] = []
		self.usage: Dict[str, Dict[str, Any]] = {}
		self.documents: Dict[str, Dict[str, Any]] = {}

	def add_document(self, doc: Dict[str, Any]):
		self.documents[doc["id"]] = doc

	def list_reports(self, user_id: str) -> List[Dict[str, Any]]:
		return [r for r in self.reports if r.get("user_id", "demo") == user_id]

	def add_report(self, report: Dict[str, Any]):
		self.reports.append(report)

	def get_usage(self, user_id: str) -> Dict[str, Any]:
		if user_id not in self.usage:
			self.usage[user_id] = {
				"questions_count": 0,
				"reports_count": 0,
				"credits": 0,
				"pointsOverTime": [],
			}
		return self.usage[user_id]

	def _push_point(self, user_id: str):
		u = self.get_usage(user_id)
		today = datetime.utcnow().strftime("%Y-%m-%d")
		pts = u.setdefault("pointsOverTime", [])
		if pts and pts[-1]["date"] == today:
			pts[-1]["questions"] = u["questions_count"]
			pts[-1]["reports"] = u["reports_count"]
		else:
			pts.append({
				"date": today,
				"questions": u["questions_count"],
				"reports": u["reports_count"],
			})

	def inc_questions(self, user_id: str):
		u = self.get_usage(user_id)
		u["questions_count"] += 1
		self._push_point(user_id)

	def inc_reports(self, user_id: str):
		u = self.get_usage(user_id)
		u["reports_count"] += 1
		u["credits"] += 1
		self._push_point(user_id)


sb = SupabaseService()