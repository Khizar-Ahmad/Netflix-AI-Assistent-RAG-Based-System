
def build_topic_prompt(query:str):
    topic_prompt = f"""
Generate a short meaningful topic/title for the following query for a Netflix recommendation chat:
Query: {query}
Topic Title:
"""
    return topic_prompt
    
def build_prompt(query: str, documents: list[str]) -> str:
    context = "\n\n".join(documents)
    
    prompt = f"""
You are a helpful Netflix recommendation assistant.

Use ONLY the context below to answer the question.
If the answer is not in the context, say you don't know.

Context:
{context}

Question:
{query}

Answer:
"""
#     # Requirements for the answer:
# Answer in HTML using Netflix design (dark theme):
# - Wrap in: <div class="space-y-3">
# - Paragraphs: <p class="text-gray-200 text-base leading-relaxed">
# - Bold points: <span class="text-red-400 font-semibold">Title:</span>
# - Emphasis: <span class="font-semibold text-white">keyword</span>
# - Code blocks: <div class="bg-gray-800 rounded-lg p-4"><pre class="text-green-400 text-sm"><code>
# - Notes: <div class="bg-gray-800 rounded-lg p-3 border-l-4 border-red-600"><p class="text-sm text-gray-300"><span class="font-semibold text-white">Note:</span>

# NO markdown. HTML only. Close all tags.

    return prompt