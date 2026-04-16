import { Test, TestingModule } from '@nestjs/testing';
import { StreaksService } from './streaks.service';
import { PrismaService } from '../../prisma/prisma.service';

const mockPrisma = {
  streak: {
    findUnique: jest.fn(),
    update: jest.fn(),
    findMany: jest.fn(),
  },
  userMilestone: {
    create: jest.fn(),
  },
};

describe('StreaksService', () => {
  let service: StreaksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StreaksService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<StreaksService>(StreaksService);
    jest.clearAllMocks();
  });

  describe('updateStreak', () => {
    it('returns null if no streak row exists', async () => {
      mockPrisma.streak.findUnique.mockResolvedValue(null);
      const result = await service.updateStreak('user-1');
      expect(result).toBeNull();
    });

    it('returns existing streak without update if already active today', async () => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const streak = { userId: 'user-1', currentStreak: 5, longestStreak: 10, lastActiveDate: today };
      mockPrisma.streak.findUnique.mockResolvedValue(streak);

      const result = await service.updateStreak('user-1');
      expect(result).toEqual(streak);
      expect(mockPrisma.streak.update).not.toHaveBeenCalled();
    });

    it('increments streak when last active was yesterday', async () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      yesterday.setHours(0, 0, 0, 0);
      const streak = { userId: 'user-1', currentStreak: 3, longestStreak: 5, lastActiveDate: yesterday };
      mockPrisma.streak.findUnique.mockResolvedValue(streak);
      mockPrisma.streak.update.mockResolvedValue({ ...streak, currentStreak: 4 });
      mockPrisma.userMilestone.create.mockResolvedValue({});

      await service.updateStreak('user-1');

      expect(mockPrisma.streak.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ currentStreak: 4, longestStreak: 5 }),
        }),
      );
    });

    it('resets streak to 1 when broken', async () => {
      const threeDaysAgo = new Date();
      threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
      threeDaysAgo.setHours(0, 0, 0, 0);
      const streak = { userId: 'user-1', currentStreak: 10, longestStreak: 10, lastActiveDate: threeDaysAgo };
      mockPrisma.streak.findUnique.mockResolvedValue(streak);
      mockPrisma.streak.update.mockResolvedValue({ ...streak, currentStreak: 1 });

      await service.updateStreak('user-1');

      expect(mockPrisma.streak.update).toHaveBeenCalledWith(
        expect.objectContaining({ data: expect.objectContaining({ currentStreak: 1 }) }),
      );
    });

    it('updates longestStreak when new streak exceeds it', async () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      yesterday.setHours(0, 0, 0, 0);
      const streak = { userId: 'user-1', currentStreak: 7, longestStreak: 7, lastActiveDate: yesterday };
      mockPrisma.streak.findUnique.mockResolvedValue(streak);
      mockPrisma.streak.update.mockResolvedValue({ ...streak, currentStreak: 8, longestStreak: 8 });
      mockPrisma.userMilestone.create.mockResolvedValue({});

      await service.updateStreak('user-1');

      expect(mockPrisma.streak.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ currentStreak: 8, longestStreak: 8 }),
        }),
      );
    });
  });

  describe('addPoints', () => {
    it('increments total points', async () => {
      mockPrisma.streak.update.mockResolvedValue({ totalPoints: 150 });
      await service.addPoints('user-1', 50);
      expect(mockPrisma.streak.update).toHaveBeenCalledWith({
        where: { userId: 'user-1' },
        data: { totalPoints: { increment: 50 } },
      });
    });
  });
});
