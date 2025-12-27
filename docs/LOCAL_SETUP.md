# Local setup for Expiry-Minder

This file explains how to create an Azure Storage account and connect it to the local Functions host.

Important: Do not paste secrets in chat. Run the commands below on your machine.

1) Ensure prerequisites:
   - Azure CLI (az)
   - Node.js 18+
   - Azure Functions Core Tools (func)

2) Create storage and write local settings (recommended automated path):

```bash
# from project root
chmod +x ./scripts/create_storage_and_resources.sh
./scripts/create_storage_and_resources.sh
```

The script will prompt for a resource group and storage account name and will create:
 - a resource group (if needed)
 - a Storage Account
 - a blob container named `incoming`
 - tables `expiries` and `users`

It can write the `api/local.settings.json` file for you (secrets remain on your local disk).

3) If you already have a connection string and want to update local settings manually:

```bash
chmod +x ./scripts/update_local_settings.sh
./scripts/update_local_settings.sh
```

4) Start local services:

```bash
# Start Azurite (if you prefer emulator) in a separate terminal
npx azurite --silent --location /tmp/azurite --debug /tmp/azurite/debug.log

# Start Functions host (in project root)
func start --script-root ./api --port 7072

# Start frontend (in another terminal)
npm --prefix ./web run dev
```

5) Troubleshooting
- If Functions host fails with `Connection refused 127.0.0.1:10000` ensure Azurite is running or `AzureWebJobsStorage` points to a valid connection string.
- If functions are missing, make sure each function folder contains `function.json` (this repo includes minimal ones).
