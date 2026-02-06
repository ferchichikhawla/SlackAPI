import { Injectable } from '@nestjs/common';
import axios from 'axios';

interface SlackApiResponse {
  ok: boolean;
  messages?: any[];
  error?: string;
}

@Injectable()
export class SlackService {
  private readonly slackApi = 'https://slack.com/api';

  async getOldMessages(channelId: string) {
    const res = await axios.get<SlackApiResponse>(
      `${this.slackApi}/conversations.history`,
      {
        headers: {
          Authorization: `Bearer ${process.env.SLACK_BOT_TOKEN}`,
        },
        params: {
          channel: channelId,
          limit: 100,
        },
      },
    );

    if (!res.data.ok) {
      throw new Error(res.data.error);
    }

    return res.data.messages;
  }
}
