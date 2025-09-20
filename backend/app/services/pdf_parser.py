# backend/app/services/pdf_parser.py
from typing import Tuple
import pdfplumber

def extract_text_from_pdf_bytes(b: bytes) -> Tuple[str, int]:
	from io import BytesIO
	text = ""
	pages = 0
	with pdfplumber.open(BytesIO(b)) as pdf:
		pages = len(pdf.pages)
		for p in pdf.pages:
			try:
				text += (p.extract_text() or "") + "\n"
			except Exception:
				continue
	return text.strip(), pages