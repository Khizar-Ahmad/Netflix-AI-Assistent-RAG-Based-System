import requests
from huggingface_hub import InferenceClient
from app.models import Message,Chat
from sqlalchemy.orm import joinedload
import os

API_TOKEN = os.getenv("API_TOKEN")
MODEL_ID = os.getenv("MODEL_ID")


def generate_topic(prompt:str):
    
    URL = f"https://router.huggingface.co/models/{MODEL_ID}"
    headers = {"Authorization": f"Bearer {API_TOKEN}"}
    payload = {"inputs": prompt}

    client = InferenceClient(
    model=MODEL_ID,
    token=API_TOKEN
)

    print(prompt)

    try:
        response = client.chat_completion(
            messages=[
                {"role": "system", "content": "You are a helpful assistant. Generate a meaningful topic"},
                {"role": "user", "content": prompt}
            ],
            max_tokens=300,
            temperature=0.5,
        )
        print(response.choices[0].message.content)

        return response.choices[0].message.content
    except Exception as e:
        print("HF API error:", e)


def generate_answer(prompt: str,user_query,db,topic_id,flag):
    # response = llm_client.chat.completions.create(
    #     model="gpt-4o-mini",
    #     messages=[
    #         {"role": "system", "content": "You are a helpful assistant."},
    #         {"role": "user", "content": prompt}
    #     ],
    #     temperature=0.3
    # )
   
   
    URL = f"https://router.huggingface.co/models/{MODEL_ID}"
    headers = {"Authorization": f"Bearer {API_TOKEN}"}
    payload = {"inputs": prompt}
    
    
    # print(prompt)
    # response = requests.post(
    #     f"https://router.huggingface.co/models/{model}",
    #     headers=headers,
    #     json=data,
    #     timeout=60
    # )


   

    client = InferenceClient(
    model=MODEL_ID,
    token=API_TOKEN
)

    print(prompt)

    try:
        # response = client.text_generation(
        #     prompt,
        #     max_new_tokens=300,
        #     temperature=0.5,
        #     top_p=0.9
        # )
        # print('---------------Generated text----------------------')
        # print(response)
        res= "I don't have enough information in my knowledge base to answer that."
        if flag:
            response = client.chat_completion(
                messages=[
                    {"role": "system", "content": "You are a helpful assistant. Answer only using the provided context."},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=300,
                temperature=0.5,
            )
            print(response.choices[0].message.content)
            res = response.choices[0].message.content
        new_Message=''
        if isinstance(topic_id, int):
            new_Message = Message(query=user_query,content=res, chat_id=topic_id)
        else:
            new_Message = Message(query=user_query,content=res, chat_id=topic_id.id)
        db.add(new_Message)
        db.commit()
        db.refresh(new_Message)
        if not isinstance(topic_id, int):
            topic_id.messages=[]
            topic_id.messages.append(new_Message)
            return topic_id
        chat = (
            db.query(Chat)
            .options(joinedload(Chat.messages))
            .filter(Chat.id == topic_id)
            .first()
        )
        return chat
    except Exception as e:
        print("HF API error:", e)


    # try:
    #     response = requests.post(URL, headers=headers, json=payload, timeout=60)
    #     # Attempt to parse JSON safely
    #     print(response)
    #     print(response.generated_text)
    #     try:
    #         data = response.json()
    #     except Exception:
    #         return f"Error: Could not decode response. Status: {response.status_code}, Text: {response.text}"

    #     # Hugging Face router sometimes returns {"error": "..."}
    #     if "error" in data:
    #         return f"HF API Error: {data['error']}"

    #     # For chat models, the result is usually a dict with 'generated_text'
    #     if isinstance(data, dict) and "generated_text" in data:
    #         return data["generated_text"]
    #     # Some models may return a list
    #     if isinstance(data, list) and "generated_text" in data[0]:
    #         return data[0]["generated_text"]

    #     return f"Unexpected response: {data}"

    # except requests.exceptions.RequestException as e:
    #     return f"Request failed: {str(e)}"

   

    # return response.json()[0]["generated_text"]

    # return response.choices[0].message.content