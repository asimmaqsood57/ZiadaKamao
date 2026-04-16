import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { CommunityService } from './community.service';
import { CreatePostDto } from './dto/create-post.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Community')
@Controller('community')
export class CommunityController {
  constructor(private readonly communityService: CommunityService) {}

  @Get('feed')
  @ApiOperation({ summary: 'Get paginated community feed' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  getFeed(@Query('page') page = 1, @Query('limit') limit = 20) {
    return this.communityService.getFeed(+page, +limit);
  }

  @Post('posts')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create a community post' })
  createPost(@CurrentUser('id') userId: string, @Body() dto: CreatePostDto) {
    return this.communityService.createPost(userId, dto);
  }

  @Post('posts/:id/like')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Like a post' })
  likePost(@Param('id') id: string) {
    return this.communityService.likePost(id);
  }

  @Get('milestones')
  @ApiOperation({ summary: 'Win Wall — verified milestones' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  getWinWall(@Query('page') page = 1, @Query('limit') limit = 20) {
    return this.communityService.getWinWall(+page, +limit);
  }

  @Get('leaderboard')
  @ApiOperation({ summary: 'Monthly income leaderboard — top 50 earners' })
  getLeaderboard() {
    return this.communityService.getMonthlyLeaderboard();
  }
}
