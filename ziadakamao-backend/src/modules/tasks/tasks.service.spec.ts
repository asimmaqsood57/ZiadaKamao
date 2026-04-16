import { Test, TestingModule } from '@nestjs/testing';
import { TasksService } from './tasks.service';
import { PrismaService } from '../../prisma/prisma.service';
import { StreaksService } from '../streaks/streaks.service';
import { NotificationsService } from '../notifications/notifications.service';
import { NotFoundException, BadRequestException } from '@nestjs/common';

const mockPrisma = {
  dailyTask: {
    findMany: jest.fn(),
    findFirst: jest.fn(),
    update: jest.fn(),
    count: jest.fn(),
    create: jest.fn(),
  },
  recommendation: {
    findFirst: jest.fn(),
  },
  streak: {
    findUnique: jest.fn(),
  },
  user: {
    findUnique: jest.fn(),
  },
  $transaction: jest.fn(),
};

const mockStreaks = { addPoints: jest.fn(), updateStreak: jest.fn() };
const mockNotifications = { sendWhatsApp: jest.fn() };

describe('TasksService', () => {
  let service: TasksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: PrismaService, useValue: mockPrisma },
        { provide: StreaksService, useValue: mockStreaks },
        { provide: NotificationsService, useValue: mockNotifications },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
    jest.clearAllMocks();
  });

  describe('getTodaysTasks', () => {
    it('returns existing tasks for today without generating new ones', async () => {
      const tasks = [{ id: 't-1', title: 'Task 1', isCompleted: false }];
      mockPrisma.dailyTask.findMany.mockResolvedValue(tasks);

      const result = await service.getTodaysTasks('user-1');
      expect(result).toEqual(tasks);
    });

    it('returns empty array when no chosen recommendation exists', async () => {
      mockPrisma.dailyTask.findMany.mockResolvedValue([]);
      mockPrisma.recommendation.findFirst.mockResolvedValue(null);

      const result = await service.getTodaysTasks('user-1');
      expect(result).toEqual([]);
    });
  });

  describe('completeTask', () => {
    it('throws NotFoundException when task not found', async () => {
      mockPrisma.dailyTask.findFirst.mockResolvedValue(null);
      await expect(service.completeTask('user-1', 'task-999')).rejects.toThrow(NotFoundException);
    });

    it('throws BadRequestException when task already completed', async () => {
      mockPrisma.dailyTask.findFirst.mockResolvedValue({
        id: 'task-1',
        userId: 'user-1',
        isCompleted: true,
        points: 50,
      });
      await expect(service.completeTask('user-1', 'task-1')).rejects.toThrow(BadRequestException);
    });

    it('marks task as completed and awards points', async () => {
      const task = { id: 'task-1', userId: 'user-1', isCompleted: false, points: 75 };
      mockPrisma.dailyTask.findFirst.mockResolvedValue(task);
      mockPrisma.dailyTask.update.mockResolvedValue({ ...task, isCompleted: true });
      mockPrisma.dailyTask.findMany.mockResolvedValue([{ ...task, isCompleted: true, id: 'task-1' }]);
      mockPrisma.streak.findUnique.mockResolvedValue({ currentStreak: 5 });
      mockPrisma.user.findUnique.mockResolvedValue({ phone: null });
      mockStreaks.addPoints.mockResolvedValue({});
      mockStreaks.updateStreak.mockResolvedValue({});

      const result = await service.completeTask('user-1', 'task-1');

      expect(mockPrisma.dailyTask.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ isCompleted: true }),
        }),
      );
      expect(mockStreaks.addPoints).toHaveBeenCalledWith('user-1', 75);
      expect(result.isCompleted).toBe(true);
    });
  });
});
