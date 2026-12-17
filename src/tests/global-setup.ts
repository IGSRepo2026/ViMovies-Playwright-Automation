import { rm } from 'node:fs/promises';
import { getAuthStorageStatePath } from '@utils/playwrightAuthState';

export default async function globalSetup(): Promise<void> {
  await rm(getAuthStorageStatePath(), { force: true });
}
