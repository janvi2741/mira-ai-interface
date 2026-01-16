# MIRA-CORA - Self-Challenging Multilingual RAG Assistant

## Project info

**URL**: http://localhost:8080/

## How can I edit this code?

There are several ways of editing your application.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes.

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- Python 3.11+
- OpenAI API key

### Installation

1. **Install Backend Dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

2. **Install Frontend Dependencies**
   ```bash
   npm install
   ```

3. **Start Backend Server**
   ```bash
   cd backend
   python main.py
   ```

4. **Start Frontend Server**
   ```bash
   npm run dev
   ```

5. **Open Application**
   ```
   http://localhost:8080/
   ```

## Features

- **Self-Challenging AI**: MIRA-CORA actively questions its own answers
- **Multilingual Support**: Responds in the user's language
- **RAG Integration**: Evidence-aware responses with confidence scoring
- **Real-time Chat**: Fast, responsive interface
- **Error Handling**: Graceful fallbacks and user feedback

## API Endpoints

- `POST /ask` - Main chat endpoint
- `GET /` - Health check

## Configuration

Update your OpenAI API key in `backend/main.py`:
```python
api_key="your-openai-api-key-here"
```

## Development

### Running Locally

1. **Backend**: `cd backend && python main.py`
2. **Frontend**: `npm run dev`
3. **Access**: `http://localhost:8080`

### Building for Production
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.
