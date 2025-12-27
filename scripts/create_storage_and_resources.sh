#!/usr/bin/env bash
set -euo pipefail

# Create Azure Resource Group and Storage Account, then create required container and tables.
# This script runs locally and will prompt you for any values. It will NOT send secrets anywhere.

RG_DEFAULT="expiry-minder-rg"
LOCATION_DEFAULT="eastus"

echo "This script will create an Azure Resource Group and Storage Account for Expiry-Minder."
echo "You must be logged in with 'az login' and have permission to create resources."

read -rp "Resource group name [${RG_DEFAULT}]: " RG
RG=${RG:-$RG_DEFAULT}
read -rp "Location [${LOCATION_DEFAULT}]: " LOCATION
LOCATION=${LOCATION:-$LOCATION_DEFAULT}

read -rp "Storage account name (lowercase, 3-24 chars). Leave empty to auto-generate: " STORAGE_NAME
if [ -z "$STORAGE_NAME" ]; then
  TIMESTAMP=$(date +%s | sha1sum | cut -c1-6)
  STORAGE_NAME="expiryminder${TIMESTAMP}"
  echo "Using generated storage account name: $STORAGE_NAME"
fi

echo "Creating resource group '$RG' in $LOCATION..."
az group create --name "$RG" --location "$LOCATION"

echo "Creating storage account '$STORAGE_NAME' (StorageV2, Standard_LRS)..."
az storage account create \
  --name "$STORAGE_NAME" \
  --resource-group "$RG" \
  --location "$LOCATION" \
  --sku Standard_LRS \
  --kind StorageV2

echo "Fetching connection string (stored locally only)..."
STORAGE_CONNECTION_STRING=$(az storage account show-connection-string --name "$STORAGE_NAME" --resource-group "$RG" --query connectionString -o tsv)

echo "Creating blob container 'incoming'..."
az storage container create --name incoming --connection-string "$STORAGE_CONNECTION_STRING" >/dev/null

echo "Creating tables 'expiries' and 'users'..."
az storage table create --name expiries --connection-string "$STORAGE_CONNECTION_STRING" >/dev/null
az storage table create --name users --connection-string "$STORAGE_CONNECTION_STRING" >/dev/null

echo "Retrieving storage account key (will keep locally)..."
STORAGE_KEY=$(az storage account keys list --account-name "$STORAGE_NAME" --resource-group "$RG" --query "[0].value" -o tsv)

echo
echo "Storage account created:
  Name: $STORAGE_NAME
  Resource group: $RG
  Location: $LOCATION"

echo
echo "Next steps (choose):"
echo "  1) Write connection info to api/local.settings.json for local Functions development"
echo "  2) Print connection string & key to console (NOT recommended for shared environments)"
echo "  3) Exit and do it manually"

read -rp "Choose 1/2/3 [1]: " CHOICE
CHOICE=${CHOICE:-1}

if [ "$CHOICE" = "2" ]; then
  echo "STORAGE_CONNECTION_STRING=$STORAGE_CONNECTION_STRING"
  echo "STORAGE_KEY=$STORAGE_KEY"
  exit 0
fi

if [ "$CHOICE" = "1" ]; then
  TARGET_FILE="$(pwd)/api/local.settings.json"
  if [ -f "$TARGET_FILE" ]; then
    read -rp "A local.settings.json already exists. Overwrite it? (y/N): " OVER
    OVER=${OVER:-N}
    if [[ ! "$OVER" =~ ^[Yy] ]]; then
      echo "Aborting write. You can manually add the connection string to $TARGET_FILE";
      exit 0
    fi
  fi

  cat > "$TARGET_FILE" <<EOF
{
  "IsEncrypted": false,
  "Values": {
    "AzureWebJobsStorage": "${STORAGE_CONNECTION_STRING}",
    "FUNCTIONS_WORKER_RUNTIME": "node",
    "STORAGE_CONTAINER_INCOMING": "incoming",
    "TABLE_EXPIRIES": "expiries",
    "TABLE_USERS": "users",
    "USE_MOCK_OCR": "false",
    "AZURE_STORAGE_ACCOUNT": "${STORAGE_NAME}",
    "AZURE_STORAGE_KEY": "${STORAGE_KEY}",
    "AZURE_STORAGE_CONNECTION_STRING": "${STORAGE_CONNECTION_STRING}"
  }
}
EOF

  echo "Wrote local settings to $TARGET_FILE (secrets stored locally)."
  echo "Start the Functions host with: func start --script-root ./api --port 7072"
  exit 0
fi

echo "Done. No secrets were printed. If you need anything else, run the scripts in the scripts/ directory."
