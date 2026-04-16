import { baseApi } from './baseApi';
import type { DailyTask } from '@/types/income.types';

export const tasksApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTodaysTasks: builder.query<DailyTask[], void>({
      query: () => '/tasks/today',
      transformResponse: (res: { data: DailyTask[] }) => res.data,
      providesTags: ['DailyTasks'],
    }),

    completeTask: builder.mutation<DailyTask, string>({
      query: (taskId) => ({ url: `/tasks/${taskId}/complete`, method: 'POST' }),
      transformResponse: (res: { data: DailyTask }) => res.data,
      async onQueryStarted(taskId, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          tasksApi.util.updateQueryData('getTodaysTasks', undefined, (draft) => {
            const task = draft.find((t) => t.id === taskId);
            if (task) {
              task.isCompleted = true;
              task.completedAt = new Date().toISOString();
            }
          }),
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
      invalidatesTags: ['Streak'],
    }),

    getTaskHistory: builder.query<{ tasks: DailyTask[]; meta: { total: number } }, void>({
      query: () => '/tasks/history',
      transformResponse: (res: { data: { tasks: DailyTask[]; meta: { total: number } } }) =>
        res.data,
    }),
  }),
});

export const { useGetTodaysTasksQuery, useCompleteTaskMutation, useGetTaskHistoryQuery } = tasksApi;
