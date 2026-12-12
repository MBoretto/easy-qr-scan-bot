function nonempty(value) {
  if (typeof value !== 'string') return ''
  return value.trim()
}

// GitHub Actions sets VITE_GIT_COMMIT. Netlify sets COMMIT_REF.
// Local `vite` serves "dev"; a local production build uses "local".
export function resolveBuildCommit(viteCommit, commitRef, isDev) {
  const fromVite = nonempty(viteCommit)
  if (fromVite) return fromVite
  const fromNetlify = nonempty(commitRef)
  if (fromNetlify) return fromNetlify
  return isDev ? 'dev' : 'local'
}

export function shortCommitHash(commit) {
  if (typeof commit === 'string' && /^[0-9a-f]{7,}$/i.test(commit)) {
    return commit.slice(0, 7)
  }
  return typeof commit === 'string' ? commit : ''
}
