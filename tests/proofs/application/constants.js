'use strict'

const path = require('node:path')

const jsonBody = { foo: '東京' }
const serializedBody = JSON.stringify(jsonBody)
const serializedLength = Buffer.byteLength(serializedBody)
const serializationError = 'HEAD must not serialize a body with a supplied length'
const scenarios = [
  { name: 'supplied_length', suppliedLength: 7, throwOnSerialize: false, expectedCalls: 0 },
  { name: 'throwing_serializer', suppliedLength: 0, throwOnSerialize: true, expectedCalls: 0 },
  { name: 'missing_length_control', throwOnSerialize: false, expectedCalls: 1 }
]
const leanCommand = 'lake'
const leanArguments = ['env', 'lean', '--stdin']
const workingDirectory = path.resolve(__dirname, '..')
const stdio = ['pipe', 'inherit', 'inherit']
const leanOptions = { cwd: workingDirectory, stdio }

module.exports = { jsonBody, serializedLength, serializationError, scenarios, leanCommand, leanArguments, leanOptions }
