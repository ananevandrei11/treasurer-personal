import * as migration_20261124_171608_initial from './20261124_171608_initial';
import * as migration_20261201_215333 from './20261201_215333';

export const migrations = [
  {
    up: migration_20261124_171608_initial.up,
    down: migration_20261124_171608_initial.down,
    name: '20261124_171608_initial',
  },
  {
    up: migration_20261201_215333.up,
    down: migration_20261201_215333.down,
    name: '20261201_215333'
  },
];
