import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fetchLikeCount, isConfigured, isLiked, rememberLike, sendLike, visitorId } from '../src/likes.ts'

const cfg = { url: 'https://db.example/', key: 'pub', site: 'ajob-hp' }
function memory(initial = {}) {
 const data = { ...initial }
 return { data, getItem: k => data[k] ?? null, setItem: (k, v) => { data[k] = v } }
}
function fakeFetch(status, body) {
 const calls = []
 const fetcher = async (url, init) => { calls.push({ url, init }); return { ok: status < 400, status, json: async () => body } }
 return { calls, fetcher }
}

test('the button is hidden unless both the address and the key are set', () => {
 assert.equal(isConfigured(cfg), true)
 assert.equal(isConfigured({ ...cfg, key: '' }), false)
 assert.equal(isConfigured({ ...cfg, url: '' }), false)
})
test('the visitor id is created once and reused', () => {
 const store = memory()
 let made = 0
 const make = () => `id-${++made}`
 assert.equal(visitorId(store, make), 'id-1')
 assert.equal(visitorId(store, make), 'id-1')
})
test('remembers and forgets liked articles per slug', () => {
 const store = memory()
 rememberLike(store, 'a', true)
 rememberLike(store, 'b', true)
 rememberLike(store, 'a', true)
 assert.equal(isLiked(store, 'a'), true)
 rememberLike(store, 'a', false)
 assert.equal(isLiked(store, 'a'), false)
 assert.equal(isLiked(store, 'b'), true)
})
test('broken saved data is treated as nothing liked', () => {
 assert.equal(isLiked(memory({ 'ajob:liked': '{oops' }), 'a'), false)
 assert.equal(isLiked(memory({ 'ajob:liked': '"a"' }), 'a'), false)
})
test('reads the count for one article', async () => {
 const { calls, fetcher } = fakeFetch(200, 7)
 assert.equal(await fetchLikeCount(cfg, 'my-post', fetcher), 7)
 assert.equal(calls[0].url, 'https://db.example/rest/v1/rpc/article_like_count')
 assert.deepEqual(JSON.parse(calls[0].init.body), { p_site_slug: 'ajob-hp', p_article_slug: 'my-post' })
 assert.equal(calls[0].init.headers.apikey, 'pub')
})
test('sends a like and an unlike with the visitor id', async () => {
 const { calls, fetcher } = fakeFetch(200, 1)
 assert.equal(await sendLike(cfg, 'my-post', 'v-1', true, fetcher), 1)
 await sendLike(cfg, 'my-post', 'v-1', false, fetcher)
 assert.deepEqual(JSON.parse(calls[0].init.body), { p_site_slug: 'ajob-hp', p_article_slug: 'my-post', p_visitor: 'v-1', p_liked: true })
 assert.equal(JSON.parse(calls[1].init.body).p_liked, false)
})
test('a refused or malformed answer is an error, not a count', async () => {
 await assert.rejects(fetchLikeCount(cfg, 'x', fakeFetch(400, { message: 'invalid request' }).fetcher))
 await assert.rejects(fetchLikeCount(cfg, 'x', fakeFetch(200, { count: 3 }).fetcher))
})
