from pathlib import Path

import docx2txt
from PyPDF2 import PdfReader

from .nlp_utils import clean_text, extract_structured_resume_data, score_resume


def extract_text_from_pdf(path):
    reader = PdfReader(path)
    pages = [page.extract_text() or "" for page in reader.pages]
    return clean_text("\n".join(pages))


def extract_text_from_docx(path):
    return clean_text(docx2txt.process(path))


def extract_text_from_resume(path):
    suffix = Path(path).suffix.lower()
    if suffix == ".pdf":
        return extract_text_from_pdf(path)
    if suffix == ".docx":
        return extract_text_from_docx(path)
    raise ValueError("Unsupported file type. Please upload a PDF or DOCX resume.")


def analyze_resume_file(path):
    text = extract_text_from_resume(path)
    parsed = extract_structured_resume_data(text)
    score, weak_sections, suggestions = score_resume(parsed)
    parsed.update(
        {
            "extracted_text": text,
            "resume_score": score,
            "weak_sections": weak_sections,
            "suggestions": suggestions,
        }
    )
    return parsed
