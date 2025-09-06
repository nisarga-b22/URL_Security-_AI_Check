from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI

openai.api_key = os.getenv("OPENAI_API_KEY")
app = FastAPI()

# Enable CORS so React can call the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3004"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define request body format
class URLRequest(BaseModel):
    url: str

@app.post("/check-url")
async def check_url(data: URLRequest):
    prompt = f"""
    You are a security expert. Determine if the following URL is a phishing link or a safe link.
    URL: {data.url}
    Respond with only "phishing" or "safe".
    """

    response = client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[{"role": "user", "content": prompt}],
        temperature=0
    )

    result = response.choices[0].message.content.strip().lower()
    return {"url": data.url, "status": result}