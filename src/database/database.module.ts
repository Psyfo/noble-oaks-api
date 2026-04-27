import { Global, Module } from '@nestjs/common';
import { DatabaseService } from './database.service';

/**
 * Global module — DatabaseService is available for injection throughout the
 * application without each feature module needing to import this module.
 */
@Global()
@Module({
  providers: [DatabaseService],
  exports: [DatabaseService],
})
export class DatabaseModule {}
