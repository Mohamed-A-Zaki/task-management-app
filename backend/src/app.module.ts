import { Module } from '@nestjs/common';
import { FoundationModule } from './modules/foundation/index.js';

@Module({ imports: [FoundationModule] })
export class AppModule {}
