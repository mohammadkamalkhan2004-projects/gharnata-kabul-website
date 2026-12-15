import * as migration_20261215_201122_initial from './20261215_201122_initial';

export const migrations = [
  {
    up: migration_20261215_201122_initial.up,
    down: migration_20261215_201122_initial.down,
    name: '20261215_201122_initial'
  },
];
