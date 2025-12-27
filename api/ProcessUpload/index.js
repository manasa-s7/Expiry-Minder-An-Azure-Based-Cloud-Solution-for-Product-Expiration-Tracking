
module.exports = async function (context, eventGridEvent) {
  const blobUrl = eventGridEvent.data.url;
  context.log("Processing upload:", blobUrl);

  const record = {
    PartitionKey: "user-demo",
    RowKey: Date.now().toString(),
    title: "Uploaded Document",
    expiryDate: "2025-12-31",
    confidence: 0.85,
    status: "NEEDS_CONFIRMATION",
    createdAt: new Date().toISOString()
  };

  context.log("Saved record", record);
};
