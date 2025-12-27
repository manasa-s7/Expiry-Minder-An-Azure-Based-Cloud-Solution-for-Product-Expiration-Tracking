const { TableClient } = require('@azure/data-tables');

module.exports = async function (context, req) {
  try {
    const body = req.body || {};
    const partitionKey = body.partitionKey;
    const rowKey = body.rowKey;
    if (!partitionKey || !rowKey) {
      context.res = { status: 400, body: { error: 'partitionKey and rowKey required' } };
      return;
    }
    const conn = process.env.AZURE_STORAGE_CONNECTION_STRING || process.env.AzureWebJobsStorage;
    const accountNameMatch = conn.match(/AccountName=([^;]+)/i);
    const accountName = accountNameMatch ? accountNameMatch[1] : null;
    const tableName = process.env.TABLE_EXPIRIES || process.env.TABLE_NAME || 'expiries';
  const tableClient = TableClient.fromConnectionString(conn, tableName);

    // For renew, set status and push expiryDate forward by 1 year
    const entityResp = await tableClient.getEntity(partitionKey, rowKey);
    const current = entityResp;
    const currentDate = new Date(current.expiryDate || new Date().toISOString());
    const newDate = new Date(currentDate);
    newDate.setFullYear(newDate.getFullYear() + 1);

    await tableClient.updateEntity({ partitionKey, rowKey, expiryDate: newDate.toISOString().slice(0,10), status: 'RENEWED' }, 'Merge');

    context.res = { body: { success: true, newExpiryDate: newDate.toISOString().slice(0,10) } };
  } catch (err) {
    context.log('RenewExpiry error', err);
    context.res = { status: 500, body: { error: err.message || err } };
  }
};
