'use strict'

const { queryInput } = require('../search-params')

function preferences (ctx) {
  const type = ctx.accepts('html', 'json')
  const language = ctx.acceptsLanguages('en', 'fr')
  return type + '/' + language
}

module.exports = function request (app, { size, kind, reread }) {
  if (kind === 'negotiation') {
    const headers = { accept: 'text/html;q=0.5, application/json', 'accept-language': 'en;q=0.5, fr' }
    if (!reread) {
      app.use(ctx => { ctx.body = preferences(ctx) })
      return { route: '/', init: { headers }, body: 'json/fr' }
    }
    app.use((ctx, next) => {
      ctx.state.first = preferences(ctx)
      if (reread === 'mutated') {
        ctx.request.headers.accept = 'text/html, application/json;q=0.5'
        ctx.request.headers['accept-language'] = 'en, fr;q=0.5'
      }
      return next()
    })
    app.use(ctx => { ctx.body = ctx.state.first + ' -> ' + preferences(ctx) })
    const body = reread === 'mutated' ? 'json/fr -> html/en' : 'json/fr -> json/fr'
    return { route: '/', init: { headers }, body }
  }
  const { query, expected } = queryInput(size, kind)
  app.use(ctx => { ctx.body = ctx.query })
  const route = '/?' + query
  const body = JSON.stringify(expected)
  const request = { route, body }
  return request
}
