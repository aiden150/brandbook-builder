#!/usr/bin/env node
import fs from "node:fs"
import path from "node:path"

const root = path.resolve(process.argv[2] || process.cwd())
const forbiddenImports = [
  "@mui",
  "antd",
  "@chakra-ui",
  "@mantine",
  "daisyui",
  "flowbite",
  "@headlessui",
]

const interactiveRoles = [
  "dialog",
  "switch",
  "tablist",
  "menu",
  "listbox",
  "combobox",
  "tooltip",
  "checkbox",
]

const sourceExt = new Set([".ts", ".tsx", ".js", ".jsx", ".css"])
const ignore = new Set(["node_modules", "dist", ".git", ".next", "build"])
const pageNamePattern = /(^|\/)(App|page|layout|brandbook|.*BrandBook)\.(tsx|jsx)$/
const productComponentNames = [
  "MetricCard",
  "RiskCard",
  "ReadinessBadge",
  "EvidencePanel",
  "MigrationStepper",
  "ReportTable",
  "DashboardShell",
  "LandingHero",
  "PricingSection",
  "EmptyState",
]

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignore.has(entry.name)) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, files)
    else if (sourceExt.has(path.extname(entry.name))) files.push(full)
  }
  return files
}

function lineNumber(text, index) {
  return text.slice(0, index).split("\n").length
}

const files = fs.existsSync(root) ? walk(root) : []
const findings = []
const hasSrc = fs.existsSync(path.join(root, "src"))
const hasTokens = fs.existsSync(path.join(root, "src", "tokens"))
const hasProductComponents = fs.existsSync(path.join(root, "src", "components", "product"))
const hasSystemComponents = fs.existsSync(path.join(root, "src", "components", "system"))

if (hasSrc) {
  if (!hasTokens) {
    findings.push({
      severity: "P2",
      file: "src/",
      line: 1,
      message: "Missing src/tokens module. Design-system tokens should be importable, not only documented inline.",
    })
  }
  if (!hasProductComponents) {
    findings.push({
      severity: "P2",
      file: "src/components/",
      line: 1,
      message: "Missing src/components/product. Product components should be importable Shadcn compositions.",
    })
  }
  if (!hasSystemComponents) {
    findings.push({
      severity: "P2",
      file: "src/components/",
      line: 1,
      message: "Missing src/components/system. System preview/documentation components should be importable.",
    })
  }
}

for (const file of files) {
  const text = fs.readFileSync(file, "utf8")
  const rel = path.relative(root, file)
  const normalizedRel = rel.split(path.sep).join("/")
  const isPageLike = pageNamePattern.test(normalizedRel)

  for (const lib of forbiddenImports) {
    const pattern = new RegExp(`from\\s+['"][^'"]*${lib.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`)
    const match = text.match(pattern)
    if (match) {
      findings.push({
        severity: "P0",
        file: rel,
        line: lineNumber(text, match.index || 0),
        message: `Forbidden UI library import detected: ${lib}`,
      })
    }
  }

  for (const role of interactiveRoles) {
    const pattern = new RegExp(`role=["']${role}["']`, "g")
    for (const match of text.matchAll(pattern)) {
      findings.push({
        severity: "P2",
        file: rel,
        line: lineNumber(text, match.index || 0),
        message: `Raw interactive role found. Confirm this is Shadcn/Radix-backed: ${role}`,
      })
    }
  }

  const fakeClickPattern = /<(div|span)[^>]*onClick=/g
  for (const match of text.matchAll(fakeClickPattern)) {
    findings.push({
      severity: "P1",
      file: rel,
      line: lineNumber(text, match.index || 0),
      message: "Potential fake interactive control. Use Button or a Shadcn primitive.",
    })
  }

  const nonStandardOpacityPattern = /\/(12|14|16|18|28|34|38|42|54|55|56|58|62|68|72|78|82|86|92|95)\b/g
  for (const match of text.matchAll(nonStandardOpacityPattern)) {
    findings.push({
      severity: "P2",
      file: rel,
      line: lineNumber(text, match.index || 0),
      message: `Non-standard Tailwind opacity class may silently fall back: ${match[0]}`,
    })
  }

  if (isPageLike) {
    const shadcnMarkupCount =
      (text.match(/<Card\b/g) || []).length +
      (text.match(/<Button\b/g) || []).length +
      (text.match(/<Badge\b/g) || []).length +
      (text.match(/<Tabs\b/g) || []).length

    if (shadcnMarkupCount > 24) {
      findings.push({
        severity: "P2",
        file: rel,
        line: 1,
        message: `Page-like file contains ${shadcnMarkupCount} Shadcn component instances. Consider extracting importable product/system components.`,
      })
    }

    for (const name of productComponentNames) {
      const localDefinition = new RegExp(`(function|const)\\s+${name}\\b`)
      if (localDefinition.test(text)) {
        const index = text.search(localDefinition)
        findings.push({
          severity: "P2",
          file: rel,
          line: lineNumber(text, index),
          message: `${name} is defined inside a page-like file. Move it to src/components/product and import it.`,
        })
      }
    }
  }
}

console.log(JSON.stringify({
  project: root,
  filesScanned: files.length,
  findings,
  result: findings.some((f) => f.severity === "P0" || f.severity === "P1") ? "fail" : "pass",
}, null, 2))

process.exit(findings.some((f) => f.severity === "P0" || f.severity === "P1") ? 1 : 0)
