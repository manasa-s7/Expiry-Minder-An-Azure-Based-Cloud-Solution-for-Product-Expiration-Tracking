const { TableClient } = require('@azure/data-tables');

module.exports = async function (context, req) {
  try {
    const body = req.body || {};
    const partitionKey = body.partitionKey;
    const rowKey = body.rowKey;
    const updates = body.updates || {};
    if (!partitionKey || !rowKey) {
      context.res = { status: 400, body: { error: 'partitionKey and rowKey required' } };
      return;
    }
    const conn = process.env.AZURE_STORAGE_CONNECTION_STRING || process.env.AzureWebJobsStorage;
    const accountNameMatch = conn.match(/AccountName=([^;]+)/i);
    const accountName = accountNameMatch ? accountNameMatch[1] : null;
    const tableName = process.env.TABLE_EXPIRIES || process.env.TABLE_NAME || 'expiries';
  const tableClient = TableClient.fromConnectionString(conn, tableName);

    // Merge the updates
    await tableClient.updateEntity({ partitionKey, rowKey, ...updates }, 'Merge');

    context.res = { body: { success: true } };
  } catch (err) {
    context.log('UpdateExpiry error', err);
    context.res = { status: 500, body: { error: err.message || err } };
  }
};
