# backend/app/core/vector_store.py
from __future__ import annotations
from typing import List, Dict, Any, Tuple
import numpy as np

class InMemoryVectorStore:
	def __init__(self):
		self.documents: Dict[str, Dict[str, Any]] = {}
		self.embeddings: Dict[str, np.ndarray] = {}

	def add(self, doc_id: str, text: str, embedding: List[float], meta: Dict[str, Any]):
		self.documents[doc_id] = {"text": text, "meta": meta}
		self.embeddings[doc_id] = np.array(embedding, dtype=np.float32)

	def search(self, query_embedding: List[float], top_k: int = 5) -> List[Tuple[str, float]]:
		if not self.embeddings:
			return []
		q = np.array(query_embedding, dtype=np.float32)
		scores = []
		for doc_id, emb in self.embeddings.items():
			num = float(np.dot(q, emb))
			den = float(np.linalg.norm(q) * np.linalg.norm(emb) + 1e-9)
			sim = num / den
			scores.append((doc_id, sim))
		scores.sort(key=lambda x: x[1], reverse=True)
		return scores[:top_k]

	def get_text(self, doc_id: str) -> str:
		return self.documents.get(doc_id, {}).get("text", "")

vector_store = InMemoryVectorStore()