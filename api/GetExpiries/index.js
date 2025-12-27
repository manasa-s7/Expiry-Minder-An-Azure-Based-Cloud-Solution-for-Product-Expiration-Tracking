const { TableServiceClient } = require('@azure/data-tables');

module.exports = async function (context, req) {
  try {
    const user = (req.query.user) || (req.body && req.body.user) || 'user-demo';
    const conn = process.env.AZURE_STORAGE_CONNECTION_STRING || process.env.AzureWebJobsStorage;
    if (!conn) {
      context.res = { status: 500, body: { error: 'Storage connection not configured' } };
      return;
    }
  const tableName = process.env.TABLE_EXPIRIES || process.env.TABLE_NAME || 'expiries';
  const { TableClient } = require('@azure/data-tables');
  const tableClient = TableClient.fromConnectionString(conn, tableName);

    const items = [];
    for await (const e of tableClient.listEntities({ queryOptions: { filter: `PartitionKey eq '${user}'` } })) {
      items.push(e);
    }

    context.res = { body: items };
  } catch (err) {
    context.log('GetExpiries error', err);
    context.res = { status: 500, body: { error: err.message || err } };
  }
};
