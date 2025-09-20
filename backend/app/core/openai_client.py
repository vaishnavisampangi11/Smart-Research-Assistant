# backend/app/core/openai_client.py
import os
from typing import List, Dict, Any, Optional
from pydantic import BaseModel
from dotenv import load_dotenv

try:
	from openai import OpenAI
except Exception:  # runtime fallback
	OpenAI = None  # type: ignore

load_dotenv()

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

class OpenAIClient:
	def __init__(self, mock: bool = False):
		self.mock = mock or (OPENAI_API_KEY is None)
		self.client = OpenAI(api_key=OPENAI_API_KEY) if (OpenAI and not self.mock) else None

	async def embed(self, texts: List[str]) -> List[List[float]]:
		if self.mock:
			return [[float((i + j) % 7) / 7.0 for j in range(256)] for i, _ in enumerate(texts)]
		assert self.client is not None
		resp = self.client.embeddings.create(model="text-embedding-3-small", input=texts)
		return [d.embedding for d in resp.data]  # type: ignore

	async def answer(self, question: str, context: str) -> Dict[str, Any]:
		if self.mock:
			return {
				"tldr": f"Based on the uploaded document: {question}",
				"keyTakeaways": [
					f"Key insight from document about {question}",
					"Important finding from uploaded content", 
					"Critical consideration based on source material"
				],
				"evidence": [
					{"source": "uploaded_document", "excerpt": context[:200], "score": 0.85},
					{"source": "document_analysis", "excerpt": context[200:400] if len(context) > 200 else context, "score": 0.75}
				],
				"suggestedNextReads": ["Related sections in document", "Further analysis needed"],
			}
		assert self.client is not None
		system = """You are an expert research assistant. Analyze the provided document context and answer the user's question with evidence-based insights.

Return structured JSON with:
- tldr: 2-3 sentence summary based on document content
- keyTakeaways: 3-5 key insights from the document
- evidence: array of evidence with source, excerpt, and confidence score (0-1)
- suggestedNextReads: 2-3 follow-up topics based on document content

Focus on information directly supported by the provided context."""
		user_msg = f"Question: {question}\n\nDocument Context:\n{context}\n\nProvide a comprehensive analysis based on the document content."
		resp = self.client.chat.completions.create(
			model="gpt-4o-mini",
			messages=[{"role": "system", "content": system}, {"role": "user", "content": user_msg}],
			temperature=0.3,
			max_tokens=1000
		)
		content = resp.choices[0].message.content or "{}"  # type: ignore
		import json
		try:
			return json.loads(content)
		except Exception:
			return {
				"tldr": f"AI Analysis: {question}",
				"keyTakeaways": ["Document-based insight", "Key finding from content", "Important consideration"],
				"evidence": [{"source": "ai_analysis", "excerpt": content[:200], "score": 0.8}],
				"suggestedNextReads": ["Related topics in document"]
			}

client = OpenAIClient(mock=bool(os.getenv("MOCK_AI", "1") == "1"))