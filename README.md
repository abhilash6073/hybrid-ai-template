# 🚀 Hybrid AI Template

A production-ready Copier template for hybrid Python/React AI projects.

## Features

- **Frontend**: Next.js 14.2 (App Router) + TypeScript + Tailwind CSS + shadcn/ui
- **Backend**: FastAPI + Poetry + Pydantic v2
- **Database**: Supabase (Postgres + pgvector for RAG)
- **AI**: OpenAI/Anthropic compatible + RAG pipeline
- **Mobile**: Responsive + PWA-ready chatbot UI
- **i18n**: Multi-language support with next-intl

## Prerequisites

- Python 3.11+
- Node.js 20+
- [Copier](https://copier.readthedocs.io/) 9.0+
- Docker (optional, for local development)

## Quick Start

### 1. Install Copier

```bash
# Using pip
pip install copier

# Or using pipx (recommended)
pipx install copier

# Or using brew (macOS)
brew install copier
```

### 2. Generate a Project

```bash
# From GitHub
copier copy gh:abhilash6073/hybrid-ai-template my-project

# From local clone
copier copy /path/to/hybrid-ai-template my-project
```

### 3. Answer the Prompts

The template will ask you about:
- Project name and description
- Architecture (fullstack, frontend, backend, ai-chatbot)
- Features (auth, chatbot, RAG, i18n)
- AI provider (OpenAI, Anthropic, or both)
- Deployment target

### 4. Set Up Your Project

```bash
cd my-project
./scripts/setup.sh
```

## Template Options

### Architecture Variants

| Variant | Description |
|---------|-------------|
| `fullstack` | Complete frontend + backend + AI integration |
| `frontend` | Next.js frontend only (expects external API) |
| `backend` | FastAPI backend only (API server) |
| `ai-chatbot` | Minimal fullstack focused on chatbot feature |

### Project Types

| Type | Description |
|------|-------------|
| `generic` | Clean slate with core features |
| `ecommerce` | Products, orders, cart, Shopify hooks |
| `edtech` | Courses, progress tracking, recommendations |
| `insurance` | Claims, policies, compliance helpers |

### Features

- **auth**: Supabase Authentication
- **chatbot**: AI-powered chat widget
- **rag**: Retrieval Augmented Generation pipeline
- **i18n**: Internationalization support
- **mobile**: Mobile-first optimizations + PWA

## Project Structure

```
my-project/
├── frontend/              # Next.js 14.2 App Router
│   ├── app/               # App directory (pages, layouts)
│   ├── components/        # React components
│   │   ├── ui/            # shadcn/ui components
│   │   └── chatbot/       # Chatbot components
│   ├── lib/               # Utilities and hooks
│   └── public/            # Static assets
├── backend/               # FastAPI backend
│   ├── routers/           # API route handlers
│   ├── services/          # Business logic (LLM, RAG)
│   ├── models/            # Pydantic schemas
│   └── tests/             # Test files
├── supabase/              # Database migrations
├── scripts/               # Helper scripts
└── docker-compose.yml     # Local development stack
```

## Updating Projects

When the template is updated, you can apply changes to existing projects:

```bash
cd my-project
copier update
```

## Development

### Contributing

1. Fork this repository
2. Create a feature branch
3. Make your changes
4. Test template generation
5. Submit a pull request

### Testing the Template

```bash
# Generate a test project
copier copy . /tmp/test-project --defaults

# Verify it runs
cd /tmp/test-project
./scripts/setup.sh
```

## License

MIT License - See [LICENSE](LICENSE) for details.

## Author

{{ author_name }} - {{ author_email }}
