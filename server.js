const fs = require("fs");
const http = require("http");
const express = require("express");
const next = require("next");
const cors = require("cors");
const cookieParser = require("cookie-parser");

process.env.NODE_ENV = "production";

const dev = process.env.NODE_ENV !== "production";
const nApp = next({ dev });

const handle = nApp.getRequestHandler();
function requireHTTPS(req, res, next) {
  if (!req.secure && req.get("x-forwarded-proto") !== "https") {
    return res.redirect("https://" + req.get("host") + req.url);
  }
  next();
}

nApp
  .prepare()
  .then(() => {
    const app = express();
    const port = 3000;

    // Middleware
    app.use(cors());
    app.use(express.json());
    app.use(cookieParser());
    app.use(express.urlencoded({ extended: false }));

    // Serve Next.js static files
    app.use("/_next/static", express.static("./.next/static"));

    // Handle all other requests with Next.js
    app.get("*", (req, res) => {
      return handle(req, res);
    });

    // Create HTTP server
    var httpServer = http.createServer(app);

    httpServer.listen(port, () => {
      console.log(`listening at port ${port} ...`);
    });
  })
  .catch((ex) => {
    console.error(ex.stack);
    process.exit(1);
  });
