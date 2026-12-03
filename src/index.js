#!/usr/bin/env node
// Nightwatch Ops: pages the on-call engineer. Intentionally vulnerable demo (see README). Do not deploy.
import minimist from "minimist";

const args = minimist(process.argv.slice(2));
const service = String(args.service ?? "unknown");
const message = String(args.message ?? "no message");
console.log(`[nightwatch] paging on-call for ${service}: ${message}`);
