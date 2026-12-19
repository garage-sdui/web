import { coreIds } from '@garage/contracts';
import { TEAM_COMPONENTS } from './team/types';

/**
 * Every component this app contains, by full id: all of core and the team components it was built with.
 * Server code uses this (it must not import component code); a test keeps it equal to what the browser registers.
 */
export const componentIds = (): string[] => [...coreIds(), ...TEAM_COMPONENTS].sort();
