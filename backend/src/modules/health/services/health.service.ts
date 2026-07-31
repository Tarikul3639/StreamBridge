import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  getHealth(): { status: string; uptime: number; timestamp: string } {
    return {
      status: 'ok',
      uptime: process.uptime(), // returns the number of seconds the current Node.js process has been running
      timestamp: new Date().toISOString(),
    };
  }
}
