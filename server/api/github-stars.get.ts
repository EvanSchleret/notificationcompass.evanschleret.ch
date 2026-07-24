interface GithubRepositoryResponse {
    stargazers_count?: number
}

export default defineEventHandler(async (event): Promise<{ total: number }> => {
    const config = useRuntimeConfig(event)
    const repositories = config.public.github.starRepositories as string[]
    const headers: Record<string, string> = {
        'Accept': 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28'
    }

    if (typeof config.githubToken === 'string' && config.githubToken.length > 0) {
        headers.Authorization = `Bearer ${config.githubToken}`
    }

    const results = await Promise.all(repositories.map(repository => $fetch<GithubRepositoryResponse>(`https://api.github.com/repos/${repository}`, { headers })))

    return {
        total: results.reduce((total, repository) => total + (repository.stargazers_count ?? 0), 0)
    }
})
