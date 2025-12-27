
const { StorageSharedKeyCredential, generateBlobSASQueryParameters, BlobSASPermissions } = require("@azure/storage-blob");

function parseConnectionString(conn) {
  const parts = conn.split(";").filter(Boolean);
  const map = {};
  for (const p of parts) {
    const [k, v] = p.split("=");
    if (k && v) map[k] = v;
  }
  return map;
}

module.exports = async function (context, req) {
  const containerName = process.env.STORAGE_CONTAINER_INCOMING || "incoming";

  // Prefer explicit account + key, fall back to parsing connection string
  let account = process.env.AZURE_STORAGE_ACCOUNT;
  let key = process.env.AZURE_STORAGE_KEY;
  const conn = process.env.AZURE_STORAGE_CONNECTION_STRING;

  if ((!account || !key) && conn) {
    const parsed = parseConnectionString(conn);
    account = account || parsed.AccountName || parsed.AccountName;
    key = key || parsed.AccountKey || parsed.AccountKey;
  }

  if (!account || !key) {
    context.log("Missing storage credentials. Set AZURE_STORAGE_ACCOUNT and AZURE_STORAGE_KEY or AZURE_STORAGE_CONNECTION_STRING.");
    context.res = {
      status: 500,
      body: { error: 'Missing AZURE_STORAGE_ACCOUNT and AZURE_STORAGE_KEY or AZURE_STORAGE_CONNECTION_STRING' }
    };
    return;
  }

  const credential = new StorageSharedKeyCredential(account, key);
  const sas = generateBlobSASQueryParameters({
    containerName,
    permissions: BlobSASPermissions.parse("cw"),
    expiresOn: new Date(Date.now() + 15 * 60 * 1000)
  }, credential).toString();

  context.res = {
    body: { sas }
  };
};
