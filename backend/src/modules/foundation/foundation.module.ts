import { Module, type DynamicModule } from '@nestjs/common';
import { settings, type Role } from '../../common/config/runtime.js';
import { connect } from '../../common/connections/runtime.js';
@Module({})
export class FoundationModule {
  static runtime(role: Role): DynamicModule {
    const config = settings(role);
    return {
      module: FoundationModule,
      providers: [
        { provide: 'RUNTIME_CONNECTIONS', useFactory: () => connect(config) },
      ],
    };
  }
}
