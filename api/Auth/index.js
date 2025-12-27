// Auth function was removed per rollback request. Keep endpoint present but return 410.
module.exports = async function (context, req) {
  context.res = {
    status: 410,
    body: { message: 'Auth endpoint removed. Login is handled locally in the demo.' }
  };
};
