
# Expiry Minder (Azure-First Serverless App)

End-to-end production-ready application to detect expiry dates from documents
and remind users before expiry.

## Tech Stack
- Azure Static Web Apps (Frontend)
- Azure Functions (Node.js Backend)
- Azure Blob Storage
- Azure Table Storage
- Azure AI Document Intelligence (OCR)
- Azure Communication Services (Email/SMS)

## Run Locally
1. Install Node.js 18+, Azure Functions Core Tools
2. cd api && npm install
3. func start
4. cd web && npm install && npm run dev

## Environment
Configure `api/local.settings.json`
