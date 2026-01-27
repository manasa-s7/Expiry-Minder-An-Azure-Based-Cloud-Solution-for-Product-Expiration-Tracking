# Expiry Minder (Azure-First Serverless App)

Expiry Minder is a production-ready, serverless application that
automatically detects expiry dates from uploaded documents and sends
timely reminders to users before expiration. Built using Azure's
serverless and AI ecosystem, the platform ensures high scalability,
reliability, and automation.

------------------------------------------------------------------------

## Project Overview

Expiry Minder allows users to upload documents such as licenses,
contracts, certificates, and other time-sensitive documents. Using Azure
AI Document Intelligence, it extracts expiry dates, securely stores
document metadata.

This system minimizes human dependency for tracking document validity
and ensures users never miss important deadlines.

------------------------------------------------------------------------

## Features

-   **Document Upload & OCR** -- Automatic expiry date extraction from
    PDFs and images.
-   **Serverless Backend** -- Azure Functions (Node.js) for scalable
    event-driven processing.
-   **Cloud Storage** -- Azure Blob Storage for secure document storage.
-   **Database Storage** -- Azure Table Storage for metadata and expiry
    tracking.
-   **Web Dashboard** -- Upload documents and view upcoming expiries.

------------------------------------------------------------------------

## Tech Stack

  Layer           Technology
  --------------- ----------------------------------------------
  Frontend        Azure Static Web Apps, HTML, CSS, JavaScript
  Backend         Azure Functions (Node.js)
  OCR & AI        Azure AI Document Intelligence
  Storage         Azure Blob Storage, Azure Table Storage
  
------------------------------------------------------------------------

## Architecture

### Data Flow

    [User]
       â†“
    [Static Web App]
       â†“
    [Azure Blob Storage] â†’ [Azure Function] â†’ [Azure Table Storage]
                               
------------------------------------------------------------------------

## Prerequisites

Ensure the following are installed before running or deploying the
application:

-   Node.js 18+
-   npm
-   Azure CLI
-   Azure Functions Core Tools
-   Git (optional)
-   Active Azure Subscription

------------------------------------------------------------------------

## Installation

### 1. Install Node.js & npm

Download: https://nodejs.org/

Verify:

    node -v
    npm -v

### 2. Install Azure CLI

Download: https://learn.microsoft.com/en-us/cli/azure/install-azure-cli

Verify:

    az version

Login:

    az login

### 3. Install Azure Functions Core Tools

    npm install -g azure-functions-core-tools@4 --unsafe-perm true

Verify:

    func --version

------------------------------------------------------------------------

## Local Setup

### 1. Clone Repository

    git clone <your-repo-url>
    cd expiry-minder

### 2. Backend Setup

    cd api
    npm install

### 3. Frontend Setup

    cd ../web
    npm install

------------------------------------------------------------------------

## Environment Configuration

Create the file `api/local.settings.json`:

``` json
{
  "IsEncrypted": false,
  "Values": {
    "AzureWebJobsStorage": "<your-storage-connection-string>",
    "FUNCTIONS_WORKER_RUNTIME": "node",
    "BlobContainerName": "<your-container-name>",
    "TableStorageName": "<your-table-name>",
    "AzureAIKey": "<your-azure-ai-key>",
    "AzureAIEndpoint": "<your-azure-ai-endpoint>",
    "CommunicationServiceConnectionString": "<your-acs-connection-string>"
  }
}
```

âš ï¸ **Important:** Never commit this file to version control.

------------------------------------------------------------------------

## Running the Application

### 1. Start Backend

    cd api
    func start

Backend URL:

    http://localhost:7071

### 2. Start Frontend

    cd ../web
    npm run dev

Frontend URL:

    http://localhost:5173

------------------------------------------------------------------------

## Deployment on Azure

### 1. Create Azure Resources

-   Azure Static Web App
-   Azure Function App
-   Azure Storage Account (Blob + Table)
-   Azure AI Document Intelligence

### 2. Connect GitHub Repository

Enable CI/CD for frontend and backend deployment.

------------------------------------------------------------------------

## Future Improvements

-   Recurring reminders (daily / weekly)
-   Authentication and multi-user support
-   Mobile push notifications
-   Advanced analytics dashboard
-   AI-based classification of document types

------------------------------------------------------------------------

## License

This project is licensed under the MIT License. 
