
from fastapi import FastAPI
from .routers import auth

app = FastAPI()

app.include_router(auth.router, prefix="/auth")

@app.get("/")
def read_root():
    return {"Hello": "World"}
