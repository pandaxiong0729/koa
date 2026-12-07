'use strict'

const path = require('node:path')

const jsonBody = { foo: 'café' }
const serializationError = 'HEAD must not serialize a body with a supplied length'
const scenarios = [
  { name: 'supplied_length', suppliedLength: 7 },
  { name: 'throwing_serializer', suppliedLength: 0, throwOnSerialize: true },
  { name: 'missing_length_control' },
  { name: 'sent_headers_without_length', flushHeaders: true }
]
const leanCommand = 'lake'
const leanArguments = ['env', 'lean', '--stdin']
const workingDirectory = path.resolve(__dirname, '..')
const stdio = ['pipe', 'inherit', 'inherit']
const leanOptions = { cwd: workingDirectory, stdio }

module.exports = { jsonBody, serializationError, scenarios, leanCommand, leanArguments, leanOptions }
