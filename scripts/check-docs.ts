import { readdirSync } from 'node:fs'
import { docs } from '../docs.config'

const origin = new URL(process.argv[2] || 'http://localhost:3000')
if (!['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname)) {
    throw new Error('Use a local development server')
}

const routes = new Set([
    '/', '/docs/getting-started', '/docs/community/releases', '/docs/community/contributing',
    ...docs.packages.map(item => item.to), ...docs.guides.map(item => item.to),
    ...(docs.ecosystem ? ['/ecosystem'] : [])
])
for (const file of readdirSync('content/docs', { recursive: true })) {
    if (!file.endsWith('.md')) continue
    const slug = file.split(/[\\/]/).map(part => part.replace(/^\d+\./, '')).join('/').replace(/\.md$/, '').replace(/\/index$/, '')
    routes.add('/docs/' + slug)
}

async function check(path: string, pattern: RegExp) {
    const url = new URL(path, origin)
    if (url.origin !== origin.origin) return
    const response = await fetch(url, { redirect: 'manual' })
    const body = await response.text()
    if (!response.ok || !pattern.test(body)) {
        throw new Error(path + ' returned ' + response.status + ' with unexpected content ' + body.slice(0, 170))
    }
    console.log(response.status, path)
}

for (const path of routes) {
    await check(path, /<title>[^<]+<\/title>/)
    if (path.startsWith('/docs/')) await check('/raw' + path.split(/[?#]/)[0] + '.md', /^# .+/m)
}
await check('/llms.txt', /\/docs\//)

async function callTool(name: string, args: Record<string, string>) {
    const response = await fetch(new URL('/mcp', origin), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json, text/event-stream' },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } })
    })
    const data = await response.json()
    if (!response.ok || !data.result || data.result.isError) throw new Error('MCP failed for ' + name)
    return JSON.parse(data.result.content[0].text)
}

const pages: { path: string }[] = await callTool('list-pages', {})
if (!pages.some(page => page.path === '/docs/getting-started') || pages.some(page => page.path.endsWith('/.navigation'))) {
    throw new Error('MCP index must list guides and exclude sidebar metadata')
}
const guide = await callTool('get-page', { path: '/docs/getting-started' })
if (!guide.content || guide.path !== '/docs/getting-started') throw new Error('MCP guide missing')
console.log('MCP verified', pages.length, 'pages')

const feed = await fetch(new URL('/api/github-releases', origin))
if (feed.status === 503) {
    const html = await (await fetch(new URL('/docs/community/releases', origin))).text()
    for (const repository of docs.repositories) {
        if (!html.includes('https://github.com/' + repository + '/releases')) {
            throw new Error('Missing release fallback for ' + repository)
        }
    }
} else {
    const releases = await feed.json()
    if (!feed.ok || !Array.isArray(releases) || releases.some(item => item.draft || !docs.repositories.includes(item.repository))) {
        throw new Error('Unexpected GitHub release feed')
    }
}
console.log('GitHub releases', feed.status)
