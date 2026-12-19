interface GithubReleaseResponse {
    tag_name: string
    name: string | null
    body: string | null
    html_url: string
    published_at: string | null
    prerelease: boolean
    draft: boolean
}

interface GithubRelease extends GithubReleaseResponse {
    repository: string
}

const getReleases = defineCachedFunction(async (repository: string): Promise<GithubRelease[]> => {
    const config = useRuntimeConfig()
    const headers: Record<string, string> = {
        'Accept': 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28'
    }

    if (typeof config.githubToken === 'string' && config.githubToken.length > 0) {
        headers.Authorization = `Bearer ${config.githubToken}`
    }

    const values = await $fetch<GithubReleaseResponse[]>(`https://api.github.com/repos/${repository}/releases`, {
        headers,
        timeout: 3500,
        retry: 0,
        query: { per_page: 20 }
    })
    return values
        .filter(release => !release.draft)
        .map(release => ({ ...release, repository }))
}, {
    name: 'github-releases',
    maxAge: 900,
    swr: true,
    getKey: (repository: string) => encodeURIComponent(repository)
})

export default defineEventHandler(async (event): Promise<GithubRelease[]> => {
    const repositories = useRuntimeConfig(event).public.github.releaseRepositories as string[]
    const releases = await Promise.all(repositories.map(repository => getReleases(repository))).catch(() => null)

    if (!releases) {
        setResponseStatus(event, 503, 'Release feed unavailable')
        return []
    }

    return releases
        .flat()
        .sort((a, b) => (b.published_at ?? '').localeCompare(a.published_at ?? ''))
})
