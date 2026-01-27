# Expiry Minder (Azure-First Serverless App)

Expiry Minder is a production-ready, serverless application that
automatically detects expiry dates from uploaded documents and sends
timely reminders to users before expiration. Built using Azure's
serverless and AI ecosystem, the platform ensures high scalability,
reliability, and automation.

------------------------------------------------------------------------

## Table of Contents

-   [Project Overview](#project-overview)
-   [Features](#features)
-   [Tech Stack](#tech-stack)
-   [Architecture](#architecture)
-   [Prerequisites](#prerequisites)
-   [Installation](#installation)
-   [Local Setup](#local-setup)
-   [Environment Configuration](#environment-configuration)
-   [Running the Application](#running-the-application)
-   [Deployment on Azure](#deployment-on-azure)
-   [Testing](#testing)
-   [Folder Structure](#folder-structure)
-   [Future Improvements](#future-improvements)
-   [License](#license)

------------------------------------------------------------------------

## Project Overview

Expiry Minder allows users to upload documents such as licenses,
contracts, certificates, and other time-sensitive documents. Using Azure
AI Document Intelligence, it extracts expiry dates, securely stores
document metadata, and automatically sends reminders via email and SMS
before the expiry date.

This system minimizes human dependency for tracking document validity
and ensures users never miss important deadlines.

------------------------------------------------------------------------

## Features

-   **Document Upload & OCR** -- Automatic expiry date extraction from
    PDFs and images.
-   **Automated Notifications** -- Email and SMS reminders using Azure
    Communication Services.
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
  Notifications   Azure Communication Services (Email & SMS)

------------------------------------------------------------------------

## Architecture

### Data Flow

    [User]
       â†“
    [Static Web App]
       â†“
    [Azure Blob Storage] â†’ [Azure Function] â†’ [Azure Table Storage]
                                 â†“
                    [Azure Communication Services] â†’ [Email / SMS]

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

### 3. Test Upload

Upload a document â†’ verify extracted expiry date â†’ check email/SMS
alerts.

------------------------------------------------------------------------

## Deployment on Azure

### 1. Create Azure Resources

-   Azure Static Web App
-   Azure Function App
-   Azure Storage Account (Blob + Table)
-   Azure AI Document Intelligence
-   Azure Communication Services

### 2. Connect GitHub Repository

Enable CI/CD for frontend and backend deployment.

### 3. Configure Environment Variables

Azure Portal â†’ Function App â†’ Configuration â†’ Add environment variables
from `local.settings.json`.

### 4. Test Live Deployment

Upload document â†’ verify reminders â†’ check table data.

------------------------------------------------------------------------

## Folder Structure

    expiry-minder/
    â”‚
    â”œâ”€ api/                 # Azure Functions backend
    â”‚   â”œâ”€ index.js
    â”‚   â”œâ”€ package.json
    â”‚   â””â”€ local.settings.json
    â”‚
    â”œâ”€ web/                 # Frontend
    â”‚   â”œâ”€ src/
    â”‚   â”‚   â”œâ”€ components/
    â”‚   â”‚   â”œâ”€ pages/
    â”‚   â”‚   â””â”€ App.js
    â”‚   â”œâ”€ package.json
    â”‚   â””â”€ vite.config.js
    â”‚
    â”œâ”€ README.md
    â””â”€ .gitignore

------------------------------------------------------------------------

## Testing

-   Unit testing using Jest.
-   Upload document â†’ verify expiry extraction â†’ confirm email/SMS
    reminders.

------------------------------------------------------------------------

## Future Improvements

-   Recurring reminders (daily / weekly)
-   Authentication and multi-user support
-   Mobile push notifications
-   Advanced analytics dashboard
-   AI-based classification of document types

------------------------------------------------------------------------

## License

This project is licensed under the MIT License. See the `LICENSE` file
for details.

