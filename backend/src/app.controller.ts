import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { mockData } from './mock-data.full';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('mock-data')
  getMockData(
    @Query('startDate') startDateStr: string,
    @Query('endDate') endDateStr: string,
  ): any[] {
    const startDate = new Date(startDateStr);
    const endDate = new Date(endDateStr);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      throw new BadRequestException(
        'startDate and endDate must be valid ISO date strings',
      );
    }

    return mockData
      .map((item) => ({
        ...item,
        startDate: new Date(item.startDate),
        endDate: item.endDate ? new Date(item.endDate) : null,
      }))
      .filter((item) => {
        const eventEnd = item.endDate ?? item.startDate;
        // Keep event if it overlaps with the requested range
        return item.startDate <= endDate && eventEnd >= startDate;
      });
  }
}
