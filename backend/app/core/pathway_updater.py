# backend/app/core/pathway_updater.py
from datetime import datetime
from typing import Dict, Any, List

MOCK_NEWS = [
	{"title": "New multimodal model surpasses previous benchmarks", "url": "https://example.com/news1", "excerpt": "A new model..."},
	{"title": "Edge AI in hospitals rises 40%", "url": "https://example.com/news2", "excerpt": "Hospitals adopt..."},
]

class PathwayUpdater:
	def __init__(self):
		self.updated_at = datetime.utcnow().isoformat()

	def refresh(self) -> Dict[str, Any]:
		self.updated_at = datetime.utcnow().isoformat()
		return {"updated_at": self.updated_at, "items": MOCK_NEWS}

	def status(self) -> Dict[str, Any]:
		return {"updated_at": self.updated_at}

updater = PathwayUpdater()