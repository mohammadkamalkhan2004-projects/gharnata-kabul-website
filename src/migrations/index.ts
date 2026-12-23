import * as migration_20261215_201122_initial from './20261215_201122_initial';
import * as migration_20261223_161252_hero_slider from './20261223_161252_hero_slider';

export const migrations = [
  {
    up: migration_20261215_201122_initial.up,
    down: migration_20261215_201122_initial.down,
    name: '20261215_201122_initial',
  },
  {
    up: migration_20261223_161252_hero_slider.up,
    down: migration_20261223_161252_hero_slider.down,
    name: '20261223_161252_hero_slider'
  },
];
