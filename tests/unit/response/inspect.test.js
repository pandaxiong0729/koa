'use strict'

const { describe, it } = require('node:test')
const response = require('../../utils/context').response
const assert = require('node:assert/strict')
const util = require('util')

describe('res.inspect()', () => {
  describe('with no response.res present', () => {
    it('should return null', () => {
      const res = response()
      res.body = 'hello'
      delete res.res
      assert.strictEqual(res.inspect(), undefined)
      assert.strictEqual(util.inspect(res), 'undefined')
    })
  })

  it('should return a json representation', () => {
    const res = response()
    res.body = 'hello'

    const expected = {
      status: 200,
      message: 'OK',
      header: {
        'content-type': 'text/plain; charset=utf-8',
        'content-length': 5
      },
      body: 'hello'
    }

    assert.deepStrictEqual(res.inspect(), expected)
    assert.deepStrictEqual(util.inspect(res), util.inspect(expected))
  })

  it('reads the outgoing headers once per snapshot', t => {
    const res = response()
    const getHeaders = t.mock.fn(() => ({ 'x-count': '1' }))
    res.res.getHeaders = getHeaders

    assert.deepStrictEqual(res.toJSON().header, { 'x-count': '1' })
    assert.strictEqual(getHeaders.mock.callCount(), 1)
  })

  it('uses the value returned by a message getter on its first read', () => {
    const res = response()
    const messages = ['Processing', undefined]
    Object.defineProperty(res, 'message', { get: () => messages.shift() })

    assert.strictEqual(res.inspect().message, 'Processing')
    assert.strictEqual(Object.hasOwn(res.inspect(), 'message'), false)
  })
})
