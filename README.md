# Expiry Minder (Azure-First Serverless App)

Expiry Minder is a serverless application that automatically detects expiry dates from documents and sends reminders to users before the expiry. The app leverages Azure’s serverless ecosystem to provide a fully scalable and automated solution.

## Project Overview

Expiry Minder allows users to upload documents such as licenses, contracts, certificates, and other time-sensitive documents. It extracts expiry dates and stores the data in Azure Table Storage. Users receive automatic reminders via email or SMS using Azure Communication Services.

## Features

- **Document Upload**: Upload documents and automatically detect expiry dates.  
- **Automated Notifications**: Send reminders via Email and SMS.  
- **Serverless Backend**: Built with Azure Functions (Node.js) for scalability.  
- **Cloud Storage**: Upload documents to Azure Blob Storage.  
- **Database**: Store document metadata and expiry dates in Azure Table Storage.  
- **Dashboard**: Simple frontend to upload documents and view upcoming expiries.  

## Tech Stack

| Layer          | Technology |
|----------------|------------|
| Frontend       | Azure Static Web Apps, HTML, CSS, JS |
| Backend        | Azure Functions (Node.js) |
| Storage        | Azure Blob Storage, Azure Table Storage |


## Prerequisites

- Node.js 18+  
- npm (comes with Node.js)  
- Azure CLI  
- Azure Functions Core Tools  
- Git (optional, for cloning the repository)  
- Azure Subscription  

## Installation

1. **Install Node.js & npm**  
   Download: [https://nodejs.org/](https://nodejs.org/)  
   Verify:
   ```cmd
   node -v
   npm -v
### Install Azure CLI

Download: [Install Guide](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli)

Verify installation:

```cmd
az version
az login

### Install Azure Functions Core Tools

```cmd
npm install -g azure-functions-core-tools@4 --unsafe-perm true




