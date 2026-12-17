import { rm } from 'node:fs/promises';
import { getAuthStorageStatePath } from '@utils/playwrightAuthState';

export default async function globalTeardown(): Promise<void> {
  await rm(getAuthStorageStatePath(), { force: true });
}
