/** Resolve the shared Host modules from the running packaged Desktop installation. */
import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const resources = 'resourcesPath' in process ? process.resourcesPath : undefined
const desktopManifest = process.versions.electron !== undefined && typeof resources === 'string'
  ? join(resources, 'app.asar', 'dsh', 'node_modules', '@deepseek-ai', 'dsh', 'package.json')
  : undefined
const desktopRequire = desktopManifest !== undefined && existsSync(desktopManifest)
  ? createRequire(desktopManifest)
  : undefined

/**
 * Resolve package exports with the running Desktop installation as the anchor.
 * @param specifier - Host package shared by the plugin and Harness.
 * @returns the installed module's file URL, or the bare name on a non-packaged runtime.
 */
function shared(specifier: string): string {
  if (desktopRequire === undefined) return specifier
  return pathToFileURL(desktopRequire.resolve(specifier)).href
}

/** The Cordis runtime that owns the current Host. */
export const { Service }: typeof import('@deepseek-ai/cordis') = await import(shared('@deepseek-ai/cordis'))
/** The Host compaction contract. */
export const { toolPairingBalancedBefore }: typeof import('@deepseek-ai/dsh-compaction') = await import(shared('@deepseek-ai/dsh-compaction'))
/** The Host message constructor. */
export const { createUserMessage }: typeof import('@deepseek-ai/dsh-llm') = await import(shared('@deepseek-ai/dsh-llm'))
/** The Host Session identity and sequence constructors. */
export const { SessionId, SessionSeq }: typeof import('@deepseek-ai/dsh-session') = await import(shared('@deepseek-ai/dsh-session'))
/** The protocol and Service class shared with the Host Gateway. */
export const { Remote, RemoteError, TypertRemoteService }: typeof import('@deepseek-ai/dsh-typert-protocol') = await import(shared('@deepseek-ai/dsh-typert-protocol'))
