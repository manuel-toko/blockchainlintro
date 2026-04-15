import type { BlockData } from '../types'

const encoder = new TextEncoder()

export async function sha256Text(input: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const digest = await crypto.subtle.digest('SHA-256', encoder.encode(input))
    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('')
  }

  return buildSimpleHash(input)
}

export function hashBlock(input: Pick<BlockData, 'index' | 'data' | 'previousHash'>): string {
  const base = `${input.index}|${input.data}|${input.previousHash}`
  const primary = buildSimpleHash(base)
  const secondary = buildSimpleHash(`${base}|salt`)
  return `${primary}${secondary}`
}

export function shortenHash(hash: string, head = 10, tail = 8): string {
  if (hash.length <= head + tail) {
    return hash
  }

  return `${hash.slice(0, head)}...${hash.slice(-tail)}`
}

export function createLinearChain(dataEntries: string[]): BlockData[] {
  const blocks: BlockData[] = []

  dataEntries.forEach((data, position) => {
    const index = position + 1
    const previousHash = position === 0 ? 'GENESIS' : blocks[position - 1].hash
    const hash = hashBlock({ index, data, previousHash })
    blocks.push({ index, data, previousHash, hash, isValid: true })
  })

  return blocks
}

function buildSimpleHash(input: string): string {
  let hash = 5381

  for (let index = 0; index < input.length; index += 1) {
    hash = (hash * 33) ^ input.charCodeAt(index)
  }

  return (hash >>> 0).toString(16).padStart(8, '0')
}

