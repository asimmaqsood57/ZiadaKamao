import { Test, TestingModule } from '@nestjs/testing';
import { IncomeService } from './income.service';
import { PrismaService } from '../../prisma/prisma.service';
import { StreaksService } from '../streaks/streaks.service';
import { NotificationsService } from '../notifications/notifications.service';

const mockPrisma = {
  incomeLog: {
    create: jest.fn(),
    count: jest.fn(),
    findMany: jest.fn(),
    aggregate: jest.fn(),
    delete: jest.fn(),
    findFirst: jest.fn(),
    groupBy: jest.fn(),
  },
  userMilestone: {
    create: jest.fn(),
    findMany: jest.fn(),
  },
  onboardingProfile: {
    findUnique: jest.fn(),
  },
  user: {
    findUnique: jest.fn(),
  },
};

const mockStreaks = { updateStreak: jest.fn(), addPoints: jest.fn() };
const mockNotifications = { sendWhatsApp: jest.fn() };

describe('IncomeService', () => {
  let service: IncomeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IncomeService,
        { provide: PrismaService, useValue: mockPrisma },
        { provide: StreaksService, useValue: mockStreaks },
        { provide: NotificationsService, useValue: mockNotifications },
      ],
    }).compile();

    service = module.get<IncomeService>(IncomeService);
    jest.clearAllMocks();
  });

  describe('logIncome', () => {
    const dto = {
      amountPkr: 25000,
      source: 'freelancing' as const,
      earnedDate: '2025-01-15',
    };

    it('marks isFirstEarning=true when no previous logs exist', async () => {
      mockPrisma.incomeLog.count.mockResolvedValue(0);
      mockPrisma.incomeLog.create.mockResolvedValue({ id: 'log-1', isFirstEarning: true, ...dto });
      mockPrisma.user.findUnique.mockResolvedValue({ phone: null });
      mockPrisma.userMilestone.create.mockResolvedValue({});
      mockPrisma.incomeLog.findMany.mockResolvedValue([]);
      mockPrisma.incomeLog.aggregate.mockResolvedValue({ _sum: { amountPkr: 25000 } });
      mockPrisma.onboardingProfile.findUnique.mockResolvedValue({ monthlyIncomeTargetPkr: 50000 });
      mockStreaks.updateStreak.mockResolvedValue({});

      await service.logIncome('user-1', dto);

      expect(mockPrisma.incomeLog.create).toHaveBeenCalledWith(
        expect.objectContaining({ data: expect.objectContaining({ isFirstEarning: true }) }),
      );
    });

    it('sends WhatsApp on first earning when phone exists', async () => {
      mockPrisma.incomeLog.count.mockResolvedValue(0);
      mockPrisma.incomeLog.create.mockResolvedValue({ id: 'log-1', isFirstEarning: true });
      mockPrisma.user.findUnique.mockResolvedValue({ phone: '+923001234567' });
      mockPrisma.userMilestone.create.mockResolvedValue({});
      mockPrisma.incomeLog.findMany.mockResolvedValue([]);
      mockPrisma.incomeLog.aggregate.mockResolvedValue({ _sum: { amountPkr: 25000 } });
      mockPrisma.onboardingProfile.findUnique.mockResolvedValue({ monthlyIncomeTargetPkr: 50000 });
      mockStreaks.updateStreak.mockResolvedValue({});
      mockNotifications.sendWhatsApp.mockResolvedValue(true);

      await service.logIncome('user-1', dto);

      expect(mockNotifications.sendWhatsApp).toHaveBeenCalledWith(
        '+923001234567',
        expect.stringContaining('Mubarak ho'),
      );
    });

    it('does not set isFirstEarning=true when previous logs exist', async () => {
      mockPrisma.incomeLog.count.mockResolvedValue(3);
      mockPrisma.incomeLog.create.mockResolvedValue({ id: 'log-2', isFirstEarning: false });
      mockPrisma.incomeLog.findMany.mockResolvedValue([]);
      mockPrisma.incomeLog.aggregate.mockResolvedValue({ _sum: { amountPkr: 0 } });
      mockPrisma.onboardingProfile.findUnique.mockResolvedValue({ monthlyIncomeTargetPkr: 50000 });
      mockStreaks.updateStreak.mockResolvedValue({});

      await service.logIncome('user-1', dto);

      expect(mockPrisma.incomeLog.create).toHaveBeenCalledWith(
        expect.objectContaining({ data: expect.objectContaining({ isFirstEarning: false }) }),
      );
      expect(mockNotifications.sendWhatsApp).not.toHaveBeenCalled();
    });
  });

  describe('getPlatformTotal', () => {
    it('returns aggregated platform income for current month', async () => {
      mockPrisma.incomeLog.aggregate.mockResolvedValue({ _sum: { amountPkr: 5000000 } });
      const result = await service.getPlatformTotal();
      expect(result.totalPkr).toBe(5000000);
    });

    it('returns 0 when no income logged', async () => {
      mockPrisma.incomeLog.aggregate.mockResolvedValue({ _sum: { amountPkr: null } });
      const result = await service.getPlatformTotal();
      expect(result.totalPkr).toBe(0);
    });
  });
});
