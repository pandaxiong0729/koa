'use strict'

const { queryInput } = require('../search-params')

module.exports = function request (app, { size, kind }) {
  if (kind === 'negotiation') {
    app.use(ctx => {
      const type = ctx.accepts('html', 'json')
      const language = ctx.acceptsLanguages('en', 'fr')
      ctx.body = type + '/' + language
    })
    const headers = { accept: 'text/html;q=0.5, application/json', 'accept-language': 'en;q=0.5, fr' }
    return { route: '/', init: { headers }, body: 'json/fr' }
  }
  const { query, expected } = queryInput(size, kind)
  app.use(ctx => { ctx.body = ctx.query })
  const route = '/?' + query
  const body = JSON.stringify(expected)
  const request = { route, body }
  return request
}
