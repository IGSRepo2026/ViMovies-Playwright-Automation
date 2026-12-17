import { createHash } from 'node:crypto';
import os from 'node:os';
import path from 'node:path';

export function getAuthStorageStatePath(): string {
  const projectId = createHash('sha256')
    .update(process.cwd().toLowerCase())
    .digest('hex')
    .slice(0, 12);

  return path.join(os.tmpdir(), `vimtv-automation-auth-${projectId}.json`);
}
