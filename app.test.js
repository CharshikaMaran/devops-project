const test = require("node:test");
const assert = require("node:assert/strict");
const server = require("./app");

async function request(path) {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  try {
    const response = await fetch(`http://127.0.0.1:${port}${path}`);
    return { status: response.status, body: await response.text() };
  } finally {
    await new Promise((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve()))
    );
  }
}

test("GET / returns a message", async () => {
  const response = await request("/");
  assert.equal(response.status, 200);
  assert.equal(response.body, "DevOps project is running");
});

test("GET /health returns service status", async () => {
  const response = await request("/health");
  assert.equal(response.status, 200);
  assert.deepEqual(JSON.parse(response.body), { status: "ok" });
});
