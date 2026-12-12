import { describe, expect, test } from 'vitest'
import { resolveBuildCommit, shortCommitHash } from '../buildInfo'

const fullSha = '0123456789abcdef0123456789abcdef01234567'
const netlifySha = 'abcdef0123456789abcdef0123456789abcdef01'

describe('resolveBuildCommit', () => {
  test('prefers VITE_GIT_COMMIT when it is set', () => {
    expect(resolveBuildCommit(fullSha, netlifySha, false)).toBe(fullSha)
  })

  test('uses Netlify COMMIT_REF when VITE_GIT_COMMIT is unset', () => {
    expect(resolveBuildCommit(undefined, netlifySha, false)).toBe(netlifySha)
    expect(resolveBuildCommit('', netlifySha, false)).toBe(netlifySha)
    expect(resolveBuildCommit('   ', netlifySha, false)).toBe(netlifySha)
  })

  test('falls back to dev for the dev server and local for a production build', () => {
    expect(resolveBuildCommit(undefined, undefined, true)).toBe('dev')
    expect(resolveBuildCommit(undefined, undefined, false)).toBe('local')
    expect(resolveBuildCommit('', '', false)).toBe('local')
  })
})

describe('shortCommitHash', () => {
  test('shows the first 7 characters of a git sha', () => {
    expect(shortCommitHash(fullSha)).toBe('0123456')
    expect(shortCommitHash('ABCDEF0123456789')).toBe('ABCDEF0')
    expect(shortCommitHash('abc1234')).toBe('abc1234')
  })

  test('leaves fallback labels unchanged', () => {
    expect(shortCommitHash('dev')).toBe('dev')
    expect(shortCommitHash('local')).toBe('local')
    expect(shortCommitHash('not-a-sha-value')).toBe('not-a-sha-value')
  })
})
