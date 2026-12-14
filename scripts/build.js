#!/usr/bin/env node
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DIST = path.join(ROOT, "dist");

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, "css"), { recursive: true });
fs.mkdirSync(path.join(DIST, "js"), { recursive: true });
fs.mkdirSync(path.join(DIST, "assets"), { recursive: true });

const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/<!--[\s\S]*?-->/g, "");
const collapseWhitespace = (s) =>
  s
    .replace(/([{};,:])\s+/g, "$1")
    .replace(/\s+([{}])/g, "$1")
    .replace(/;\}/g, "}")
    .replace(/\n\s*/g, "\n")
    .trim();

const css = collapseWhitespace(stripComments(fs.readFileSync(path.join(ROOT, "css", "style.css"), "utf8")));
fs.writeFileSync(path.join(DIST, "css", "style.css"), css, "utf8");

const js = fs.readFileSync(path.join(ROOT, "js", "main.js"), "utf8").trim();
fs.writeFileSync(path.join(DIST, "js", "main.js"), js, "utf8");

let html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
html = html.replace(/\n\s*/g, "\n").trim();
fs.writeFileSync(path.join(DIST, "index.html"), html, "utf8");

fs.copyFileSync(path.join(ROOT, "assets", "favicon.svg"), path.join(DIST, "assets", "favicon.svg"));
fs.copyFileSync(path.join(ROOT, "assets", "logo.jfif"), path.join(DIST, "assets", "logo.jfif"));

console.log("dist/ собран:", fs.readdirSync(DIST).join(", "));
