import urllib.request, json
req = urllib.request.Request(
    'http://localhost:8000/api/nvidia', 
    method='POST', 
    data=b'{"model":"qwen/qwen3.5-397b-a17b","messages":[{"role":"user","content":"hello"}]}', 
    headers={
        'Content-Type':'application/json',
        'Authorization': 'Bearer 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'
    }
)
try:
    res = urllib.request.urlopen(req)
    print("STATUS:", res.status)
    print("BODY:", res.read())
except Exception as e:
    print("EXCEPTION:", e)
    if hasattr(e, 'read'):
        print("ERROR BODY:", e.read())
