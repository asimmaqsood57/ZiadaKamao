import { Module } from '@nestjs/common';
import { ShareCardController } from './share-card.controller';
import { ShareCardService } from './share-card.service';

@Module({
  controllers: [ShareCardController],
  providers: [ShareCardService],
})
export class ShareCardModule {}
