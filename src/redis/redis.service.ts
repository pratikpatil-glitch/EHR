import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
  Logger,
} from '@nestjs/common';

import { Redis } from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);

  private redis: Redis;

  constructor() {
    this.redis = new Redis({
      host: process.env.REDIS_HOST || '127.0.0.1',
      port: Number(process.env.REDIS_PORT || 6379),
    });
  }

  // Runs when the NestJS application starts
  async onModuleInit() {
    await this.redis.ping();
    this.logger.log('Redis connected successfully!');
  }

  // Access Redis client from other services
  getClient(): Redis {
    return this.redis;
  }

  // Close Redis connection when application stops
  async onModuleDestroy() {
    await this.redis.quit();
  }
}
