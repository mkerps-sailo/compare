import { ICMDS } from '@common';

export const CMDS: ICMDS = {
  logs: {
    legacy: {
      create: 'logs.legacy.create',
      update: 'logs.legacy.update',
      search: {
        id: 'logs.legacy.search.id',
        user: 'logs.legacy.search.user',
        terms: 'logs.legacy.search.terms',
      },
    },
    trace: {
      create: 'logs.trace.create',
      update: 'logs.trace.update',
    },
    event: {
      create: 'logs.event.create',
      update: 'logs.event.create',
    },
  },
};
