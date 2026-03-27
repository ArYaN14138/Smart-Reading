# Smart PDF Reader

Step 1 bootstrap for a production-oriented MERN application:

- `client`: React + Vite + Tailwind CSS
- `server`: Express + MongoDB + JWT authentication

## Run locally

1. Copy `server/.env.example` to `server/.env`
2. Copy `client/.env.example` to `client/.env`
3. Install dependencies:
   - `npm install`
4. Start both apps:
   - `npm run dev`

## Step 1 features

- User registration
- User login
- Protected dashboard route
- Backend auth APIs:
  - `POST /api/auth/register`
  - `POST /api/auth/login`
  - `GET /api/auth/me`

## Step 2 features

- Protected PDF upload with Multer
- PDF metadata persistence in MongoDB
- User library dashboard
- Local storage-based PDF serving for development
- First reader page using `react-pdf`

## New backend APIs

- `GET /api/pdfs`
- `GET /api/pdfs/:id`
- `POST /api/pdfs/upload`
- `DELETE /api/pdfs/:id`

## Step 3 features

- Book-like two-page spread reader
- Selection-based AI panel
- Dictionary mode with English and Hindi meanings
- Explain, summarize, and ask-about-selection actions

## AI APIs

- `POST /api/ai/explain`
- `POST /api/ai/translate`

## AI setup

1. Add `OPENAI_API_KEY` to `server/.env`
2. Optionally add `OPENAI_MODEL=gpt-5-mini`
3. Restart the server

## AI fallback options

- `AI_PROVIDER=openai`
- `AI_PROVIDER=huggingface`
- `AI_PROVIDER=mock`
- `AI_FALLBACK_MODE=mock`
- `DICTIONARY_PROVIDER=free`
- `HF_TOKEN=...`
- `HF_MODEL=Qwen/Qwen2.5-7B-Instruct`
