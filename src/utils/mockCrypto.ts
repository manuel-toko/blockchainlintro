export interface MockKeyPair {
  publicKey: string
  privateKey: string
}

export function mockDigest(input: string): string {
  const parts = ['base', 'branch', 'proof', 'link'].map((salt) =>
    buildSimpleHash(`${salt}|${input}`),
  )

  return parts.join('')
}

export function mineMockHash(payload: string, nonce: number): string {
  return mockDigest(`${payload}|nonce:${nonce}`)
}

export function meetsDifficulty(hash: string, prefix = '000'): boolean {
  return hash.startsWith(prefix)
}

export function generateMockKeyPair(seedLabel = 'wallet'): MockKeyPair {
  const entropy = `${seedLabel}|${Date.now()}|${Math.random().toString(16).slice(2)}`
  const privateKey = `priv_${mockDigest(`private|${entropy}`).slice(0, 32)}`
  const publicKey = `pub_${mockDigest(`public|${privateKey}`).slice(0, 24)}`

  return { publicKey, privateKey }
}

export function createMockSignature(message: string, privateKey: string): string {
  return `sig_${mockDigest(`${message}|${privateKey}`).slice(0, 28)}`
}

export function verifyMockSignature(
  message: string,
  signature: string,
  publicKey: string,
  keyPairs: MockKeyPair[],
): boolean {
  const pair = keyPairs.find((candidate) => candidate.publicKey === publicKey)

  if (!pair) {
    return false
  }

  return createMockSignature(message, pair.privateKey) === signature
}

function buildSimpleHash(input: string): string {
  let hash = 5381

  for (let index = 0; index < input.length; index += 1) {
    hash = (hash * 33) ^ input.charCodeAt(index)
  }

  return (hash >>> 0).toString(16).padStart(8, '0')
}
