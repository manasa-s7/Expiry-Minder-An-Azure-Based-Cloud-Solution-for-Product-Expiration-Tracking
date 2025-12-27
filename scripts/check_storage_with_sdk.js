const { BlobServiceClient } = require('@azure/storage-blob');
const { TableClient } = require('@azure/data-tables');
const fs = require('fs');

async function main(){
  try{
    const settingsRaw = fs.readFileSync('api/local.settings.json','utf8');
    const settings = JSON.parse(settingsRaw).Values || JSON.parse(settingsRaw);
    const conn = settings.AzureWebJobsStorage || settings.AZURE_STORAGE_CONNECTION_STRING || settings.AZURE_STORAGE_CONNECTIONS || '';
    if(!conn){
      console.error('No connection string found in api/local.settings.json (AzureWebJobsStorage or AZURE_STORAGE_CONNECTION_STRING)');
      process.exit(2);
    }

    console.log('Using connection string from api/local.settings.json (not displayed)');

    const blobServiceClient = BlobServiceClient.fromConnectionString(conn);
    console.log('Listing blob containers (first 50):');
    let i = 0;
    for await (const c of blobServiceClient.listContainers()){
      console.log(' -', c.name);
      if(++i>49) break;
    }

    // For table service, try to list the tables using TableClient; the SDK expects an endpoint and name
    // We'll attempt to list the tables by using REST: the @azure/data-tables SDK v13+ has TableClient but no service client listTables.
    // Use TableClient for known table names from local.settings.json to check existence.
    const possibleTables = [
      (settings.TABLE_EXPIRIES || settings.TABLE_NAME || 'expiries'),
      (settings.TABLE_USERS || 'users')
    ];

    const accountNameMatch = conn.match(/AccountName=([^;]+)/i);
    if(!accountNameMatch){
      console.error('Could not parse AccountName from connection string; skipping table checks.');
      process.exit(0);
    }
    const accountName = accountNameMatch[1];
    const tablesEndpoint = `https://${accountName}.table.core.windows.net`;

    for(const t of possibleTables){
      try{
        const client = TableClient.fromConnectionString(conn, t);
        // attempt a simple query that returns zero or more (top 1)
        const iter = client.listEntities({ top: 1 });
        const res = await iter.next();
        console.log(`Table '${t}': accessible (queried, entity present? ${!res.done})`);
      }catch(err){
        console.error(`Table '${t}': error or not accessible ->`, err.message || err);
      }
    }

    process.exit(0);
  }catch(err){
    console.error('Unexpected error:', err.message || err);
    process.exit(3);
  }
}

main();
