import { ICMDS } from '@common';

export const CMDS: ICMDS = {
  auth: {
    companies: {
      search: {
        one: 'auth.companies.search.one',
        all: 'auth.companies.search.list',
      },
    },
    validate: {
      create: 'auth.create.key',
      generate: 'auth.generate.signature',
      key: 'auth.validate.key',
      authorization: 'auth.validate.authorization',
      legacy: 'auth.validate.legacy',
    },
    identity: {
      search: {
        list: 'auth.identity.search.list',
        one: 'auth.identity.search.one',
      },
    },
  },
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
  },
  integrations: {
    email: {
      // search: 'integrations.search',
      // active: 'integrations.active',
      // proccess: 'integrations.process',
      notification: 'integrations.email.notification',
    },
  },
  commercial: {
    contracts: {
      create: 'commercial.contracts.create',
      change: {
        balance: 'commercial.contracts.change.balance',
        limit: 'commercial.contracts.change.limit',
      },
      search: {
        one: 'commercial.contracts.search.one',
        list: 'commercial.contracts.search.list',
        reference: 'commercial.contracts.search.reference',
        all: 'commercial.contracts.search.all',
      },
    },
    products: {
      search: {
        one: 'commercial.products.search.one',
      },
    },
  },
};
