#!/usr/bin/env node

import { add } from "./core/processor"
import { processSomething } from "./core/processor"
import fs from "fs"
import path from "path"

const args = process.argv.slice(2)

if (args.length === 0) {
  console.error("Usage: my-tool <file> [--upper]")
  process.exit(1)
}

const filePath = path.resolve(process.cwd(), args[0])
const upper = args.includes("--upper")

const input = fs.readFileSync(filePath, "utf-8")
const result = processSomething(input)

console.log(result)

