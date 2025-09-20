# backend/app/services/export_service.py
from typing import Literal, Dict
from datetime import datetime
import os

EXPORT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "exports"))
os.makedirs(EXPORT_DIR, exist_ok=True)

def export_pdf(report: dict) -> str:
	from reportlab.lib.pagesizes import letter
	from reportlab.pdfgen import canvas
	filename = f"report_{report['id']}.pdf"
	path = os.path.join(EXPORT_DIR, filename)
	c = canvas.Canvas(path, pagesize=letter)
	textobject = c.beginText(40, 750)
	textobject.textLine("Smart Research Assistant Report")
	textobject.textLine(f"Question: {report['question']}")
	textobject.textLine("")
	textobject.textLine("TL;DR:")
	textobject.textLine(report['answer']['tldr'])
	for k in report['answer'].get('keyTakeaways', []):
		textobject.textLine(f"- {k}")
	c.drawText(textobject)
	c.showPage()
	c.save()
	return path

def export_docx(report: dict) -> str:
	from docx import Document
	filename = f"report_{report['id']}.docx"
	path = os.path.join(EXPORT_DIR, filename)
	doc = Document()
	doc.add_heading('Smart Research Assistant Report', 0)
	doc.add_paragraph(f"Question: {report['question']}")
	doc.add_heading('TL;DR', level=1)
	doc.add_paragraph(report['answer']['tldr'])
	doc.add_heading('Key Takeaways', level=1)
	for k in report['answer'].get('keyTakeaways', []):
		doc.add_paragraph(k, style='List Bullet')
	doc.save(path)
	return path

def export_pptx(report: dict) -> str:
	from pptx import Presentation
	from pptx.util import Inches, Pt
	filename = f"report_{report['id']}.pptx"
	path = os.path.join(EXPORT_DIR, filename)
	prs = Presentation()
	title_slide_layout = prs.slide_layouts[0]
	slide = prs.slides.add_slide(title_slide_layout)
	slide.shapes.title.text = "Smart Research Assistant"
	slide.placeholders[1].text = report['question']
	# insights slide
	layout = prs.slide_layouts[1]
	slide2 = prs.slides.add_slide(layout)
	slide2.shapes.title.text = "Key Takeaways"
	tf = slide2.placeholders[1].text_frame
	for k in report['answer'].get('keyTakeaways', []):
		p = tf.add_paragraph()
		p.text = k
		p.level = 1
	prs.save(path)
	return path

def export_report(report: dict, kind: Literal['pdf','docx','pptx']) -> str:
	if kind == 'pdf':
		return export_pdf(report)
	if kind == 'docx':
		return export_docx(report)
	return export_pptx(report)