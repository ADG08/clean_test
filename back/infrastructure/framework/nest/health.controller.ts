import { Controller, Get } from '@nestjs/common';

@Controller()
export class HealthController {
  @Get('health')
  public getHealth() {
    return { status: 'OK', timestamp: new Date().toISOString() };
  }
}


