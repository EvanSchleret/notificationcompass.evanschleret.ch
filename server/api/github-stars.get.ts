interface PortfolioPackage {
    fullName: string
    stars: number
    license: string | null
    release: { version: string } | null
}

interface RepositoryInfo {
    stargazers_count: number
    license: { spdx_id: string } | null
}

export default defineCachedEventHandler(async (event) => {
    const config = useRuntimeConfig(event)
    const headers: Record<string, string> = {
        'Accept': 'application/vnd.github+json',
        'User-Agent': 'Package-Docs'
    }
    if (config.githubToken) headers.Authorization = `Bearer ${config.githubToken}`

    const portfolio = config.public.github.portfolio
        ? await $fetch<PortfolioPackage[]>(config.public.github.portfolio, {
            timeout: 2500,
            retry: 0
        }).catch(() => [])
        : []

    const options = { headers, timeout: 3500, retry: 0 }
    const repositories = await Promise.all(config.public.github.repositories.map(async (repository: string) => {
        const entry = Array.isArray(portfolio) && portfolio.find(pkg => pkg.fullName === repository)
        if (entry && typeof entry.stars === 'number') {
            return {
                repository,
                stars: entry.stars,
                license: entry.license,
                version: entry.release?.version ?? null
            }
        }

        const url = `https://api.github.com/repos/${repository}`
        const [info, release] = await Promise.all([
            $fetch<RepositoryInfo>(url, options).catch(() => null),
            $fetch<{ tag_name: string }>(`${url}/releases/latest`, options).catch(() => null)
        ])

        return {
            repository,
            stars: info?.stargazers_count ?? null,
            license: info?.license?.spdx_id === 'NOASSERTION' ? null : info?.license?.spdx_id ?? null,
            version: release?.tag_name ?? null
        }
    }))

    const total = repositories.every(pkg => pkg.stars !== null)
        ? repositories.reduce((sum, pkg) => sum + (pkg.stars ?? 0), 0)
        : null

    return { total, repositories }
}, { maxAge: 3600, swr: true, getKey: () => 'ecosystem-v1' })
