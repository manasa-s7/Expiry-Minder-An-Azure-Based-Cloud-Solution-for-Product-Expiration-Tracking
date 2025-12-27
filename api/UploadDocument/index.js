const { BlobServiceClient } = require('@azure/storage-blob');
const { TableClient } = require('@azure/data-tables');
const { v4: uuidv4 } = require('uuid');

module.exports = async function (context, req) {
  try {
    const body = req.body || {};
    const filename = body.filename || `upload-${Date.now()}`;
    const contentBase64 = body.contentBase64;
    const user = body.user || 'user-demo';

    if (!contentBase64) {
      context.res = { status: 400, body: { error: 'contentBase64 required' } };
      return;
    }

    const conn = process.env.AZURE_STORAGE_CONNECTION_STRING || process.env.AzureWebJobsStorage;
    if (!conn) {
      context.res = { status: 500, body: { error: 'Storage connection not configured' } };
      return;
    }

    const blobService = BlobServiceClient.fromConnectionString(conn);
    const containerName = process.env.STORAGE_CONTAINER_INCOMING || 'incoming';
    const containerClient = blobService.getContainerClient(containerName);
    await containerClient.createIfNotExists();

    const blobName = `${user}/${uuidv4()}-${filename}`;
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);
    const buffer = Buffer.from(contentBase64, 'base64');
    await blockBlobClient.uploadData(buffer, { blobHTTPHeaders: { blobContentType: body.contentType || 'application/octet-stream' } });

    // Mock OCR: attempt to find a date pattern in the filename or use a default
    const dateMatch = filename.match(/(\d{4}-\d{2}-\d{2})/);
    const expiryDate = dateMatch ? dateMatch[1] : new Date(Date.now() + 1000 * 60 * 60 * 24 * 365).toISOString().slice(0, 10);

    // Save to table
    const tableName = process.env.TABLE_EXPIRIES || process.env.TABLE_NAME || 'expiries';
    const accountNameMatch = conn.match(/AccountName=([^;]+)/i);
    const accountName = accountNameMatch ? accountNameMatch[1] : null;
  const tableClient = TableClient.fromConnectionString(conn, tableName);

    const entity = {
      partitionKey: user,
      rowKey: uuidv4(),
      title: filename,
      blobUrl: blockBlobClient.url,
      expiryDate: expiryDate,
      confidence: 0.85,
      status: 'NEEDS_CONFIRMATION',
      createdAt: new Date().toISOString()
    };

    await tableClient.createEntity(entity);

    context.res = { body: { success: true, entity } };
  } catch (err) {
    context.log('UploadDocument error', err);
    context.res = { status: 500, body: { error: err.message || err } };
  }
};
