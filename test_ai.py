import urllib.request
import json
import time

url = 'http://localhost:8000/api/nvidia'
headers = {
    'Authorization': 'Bearer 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',
    'Content-Type': 'application/json'
}

prompt = """You are an expert fashion stylist. Based on the selected gender (Women (sarees, salwar kameez, kurtas, lehengas, dupattas, churidars, etc.)), create exactly 3 distinct outfit combinations. 
Do not explain, just return a strictly valid JSON array. Each object MUST have this exact structure:
[
  {
    "occasion": "Diwali Celebration",
    "category": "Festive",
    "topItem": "Red Silk Saree with Gold Border",
    "topColor": "#C41E3A",
    "bottomItem": "Matching Red Petticoat",
    "bottomColor": "#8B0000",
    "accessories": "Gold Jewelry, Red Bindi",
    "description": "Perfect festive look with traditional red and gold combination for Diwali celebrations.",
    "topPosition": {"top": "15%", "left": "25%", "width": "50%", "height": "25%"},
    "bottomPosition": {"top": "45%", "left": "30%", "width": "40%", "height": "35%"}
  }
]"""

payload = {
    "model": "meta/llama-3.1-70b-instruct",
    "messages": [{ "role": "user", "content": prompt }],
    "max_tokens": 2048,
    "temperature": 0.60,
    "top_p": 0.95,
    "top_k": 20,
    "presence_penalty": 0,
    "repetition_penalty": 1,
    "stream": False
}

req = urllib.request.Request(url, method='POST', headers=headers, data=json.dumps(payload).encode('utf-8'))

print("Sending request...")
start_time = time.time()
try:
    res = urllib.request.urlopen(req)
    print("Time taken:", time.time() - start_time)
    data = json.loads(res.read())
    content = data['choices'][0]['message']['content']
    print("\n--- RAW CONTENT ---")
    print(content)
except Exception as e:
    print("Error:", str(e))
    if hasattr(e, 'read'):
        print(e.read())
