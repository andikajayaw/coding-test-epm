import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { mockData } from './mock-data';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('mock-data')
  getMockData(startDate: Date, endDate: Date): any[] {
    const filteredData = mockData.filter((item) => {
      return item.startDate >= startDate && item.endDate <= endDate;
    });
    return filteredData;
  }
}
