const { TableServiceClient } = require('@azure/data-tables');
const fs = require('fs');

async function main(){
  try{
    const settingsRaw = fs.readFileSync('api/local.settings.json','utf8');
    const settings = JSON.parse(settingsRaw).Values || JSON.parse(settingsRaw);
    const conn = settings.AzureWebJobsStorage || settings.AZURE_STORAGE_CONNECTION_STRING || '';
    if(!conn){
      console.error('No connection string found in api/local.settings.json');
      process.exit(2);
    }

    const service = TableServiceClient.fromConnectionString(conn);
    const tables = ['expiries','users'];
    for(const t of tables){
      try{
        console.log('Creating table (if not exists):', t);
        await service.createTable(t);
        console.log('Created or exists:', t);
      }catch(err){
        // SDK may throw if exists — print message
        console.error('Error creating table', t, err.message || err);
      }
    }

    console.log('Done');
    process.exit(0);
  }catch(err){
    console.error('Unexpected error:', err.message || err);
    process.exit(3);
  }
}

main();
