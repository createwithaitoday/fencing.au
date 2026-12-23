process.env.NODE_ENV = process.env.NODE_ENV || "production";

const { createServer } = require("http");
const { parse } = require("url");
const next = require("next");

const port = parseInt(process.env.PORT || "3000", 10);
const hostname = "0.0.0.0";
const app = next({ dev: false, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => {
    const parsed = parse(req.url, true);
    handle(req, res, parsed);
  }).listen(port, hostname, () => {
    console.log(`Fencing.au listening on ${port}`);
  });
});
