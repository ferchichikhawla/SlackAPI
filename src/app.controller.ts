import { Controller, Get, Post, Body, HttpCode, Param } from '@nestjs/common';
import { AppService } from './app.service';
import { SlackService } from './slack.service';

interface SlackEventBody {
  type: string;
  challenge?: string;
  [key: string]: any;
}

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly slackService: SlackService,
  ) {}

  @Get('slack/old-messages/:channelId')
  async getOldMessages(@Param('channelId') channelId: string) {
    return await this.slackService.getOldMessages(channelId);
  }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('slack/events')
  @HttpCode(200)
  handleSlackEvents(@Body() body: SlackEventBody) {
    if (body.type === 'url_verification') {
      return { challenge: body.challenge };
    }

    console.log('Slack event reçu:', body);
    return { ok: true };
  }
}
