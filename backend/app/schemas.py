from datetime import date
from typing import Literal, Optional
from pydantic import BaseModel, Field

class Item(BaseModel):
    field: str
    status: Literal["confirmed", "unclear"]
    value: str
    quote: str
    reason: str = ""

class Question(BaseModel):
    question: str
    field: str = ""
    priority: int = 3

class Contradiction(BaseModel):
    quote_a: str
    quote_b: str
    note: str = ""

class Extraction(BaseModel):
    items: list[Item]
    questions: list[Question] = []
    contradictions: list[Contradiction] = []

class NewProject(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    client: str = Field("", max_length=120)
    deadline: Optional[date] = None
    request_text: str = Field(min_length=10, max_length=6000)

class Reply(BaseModel):
    text: str = Field(min_length=2, max_length=3000)

class BriefUpdate(BaseModel):
    brief: dict[str, str]
