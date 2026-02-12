import torch
from sentence_transformers import SentenceTransformer

print("Torch version:", torch.__version__)
print("CUDA available:", torch.cuda.is_available())

model = SentenceTransformer("all-MiniLM-L6-v2")
print("SentenceTransformer loaded successfully")