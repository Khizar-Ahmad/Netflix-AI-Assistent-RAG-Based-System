from pathlib import Path

def load_documents(data_dir: Path):
    documents = []

    for file in data_dir.iterdir():
        if file.suffix in [".txt", ".md"]:
            text = file.read_text(encoding="utf-8")
            documents.append({
                "id": file.stem,
                "text": text,
                "metadata": {
                    "source": "netflix",
                    "file_name": file.name
                }
            })

    return documents