#!/usr/bin/env node
import fs from "node:fs"
import path from "node:path"

const root = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd()
const required = ["package.json", "src", "index.html"]
const missing = required.filter((entry) => !fs.existsSync(path.join(root, entry)))

if (missing.length) {
  console.error(`Missing expected brand-book project entries: ${missing.join(", ")}`)
  process.exit(1)
}

const packageJson = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"))
const scripts = packageJson.scripts || {}

console.log("Brand-book project preflight")
console.log(`root: ${root}`)
console.log(`name: ${packageJson.name || "(unnamed)"}`)
console.log(`build script: ${scripts.build ? "yes" : "no"}`)
console.log(`dev script: ${scripts.dev ? "yes" : "no"}`)

if (!scripts.build) {
  console.error("Missing package.json scripts.build")
  process.exit(1)
}
