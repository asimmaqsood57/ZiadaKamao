-- CreateEnum
CREATE TYPE "SubscriptionTier" AS ENUM ('free', 'pro', 'plus', 'b2b');

-- CreateEnum
CREATE TYPE "PrimarySkill" AS ENUM ('finance_accounts', 'hr_admin', 'sales_bd', 'it_software', 'marketing', 'operations', 'management', 'legal', 'procurement', 'customer_service', 'project_mgmt', 'other');

-- CreateEnum
CREATE TYPE "RiskTolerance" AS ENUM ('very_low', 'low', 'medium', 'high');

-- CreateEnum
CREATE TYPE "IncomeCategory" AS ENUM ('freelancing', 'teaching', 'business', 'investment', 'consulting');

-- CreateEnum
CREATE TYPE "RiskLevel" AS ENUM ('very_low', 'low', 'medium', 'high');

-- CreateEnum
CREATE TYPE "IncomeSource" AS ENUM ('bookkeeping', 'tax_filing', 'training', 'freelancing', 'consulting', 'selling', 'investment_return', 'other');

-- CreateEnum
CREATE TYPE "MilestoneType" AS ENUM ('FIRST_EARNING', 'FIRST_CLIENT', 'GOAL_50_PERCENT', 'GOAL_100_PERCENT', 'STREAK_7', 'STREAK_30', 'STREAK_90', 'EARNING_50K', 'EARNING_100K');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "fullName" TEXT NOT NULL,
    "hashedPassword" TEXT,
    "refreshToken" TEXT,
    "subscriptionTier" "SubscriptionTier" NOT NULL DEFAULT 'free',
    "subscriptionExpiresAt" TIMESTAMP(3),
    "isEmailVerified" BOOLEAN NOT NULL DEFAULT false,
    "isOnboardingComplete" BOOLEAN NOT NULL DEFAULT false,
    "avatarUrl" TEXT,
    "city" TEXT,
    "isPublicProfile" BOOLEAN NOT NULL DEFAULT true,
    "referralCode" TEXT,
    "referredBy" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "onboarding_profiles" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "primarySkill" "PrimarySkill" NOT NULL,
    "additionalSkills" TEXT[],
    "jobTitle" TEXT NOT NULL,
    "yearsExperience" INTEGER,
    "companyType" TEXT,
    "monthlyIncomeTargetPkr" INTEGER NOT NULL,
    "freeHoursPerWeek" INTEGER NOT NULL,
    "riskTolerance" "RiskTolerance" NOT NULL DEFAULT 'low',
    "startupCapitalPkr" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "onboarding_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "income_streams" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "nameUrdu" TEXT,
    "category" "IncomeCategory" NOT NULL,
    "targetSkills" TEXT[],
    "minEarningPkr" INTEGER NOT NULL,
    "maxEarningPkr" INTEGER NOT NULL,
    "minHoursPerWeek" INTEGER NOT NULL,
    "maxHoursPerWeek" INTEGER NOT NULL,
    "startupCostPkr" INTEGER NOT NULL DEFAULT 0,
    "riskLevel" "RiskLevel" NOT NULL,
    "description" TEXT NOT NULL,
    "platforms" TEXT[],
    "tags" TEXT[],
    "actionPlanTemplate" JSONB,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "income_streams_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "recommendations" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "incomeStreamId" TEXT NOT NULL,
    "matchScore" INTEGER NOT NULL,
    "personalizedReason" TEXT NOT NULL,
    "actionPlan" JSONB NOT NULL,
    "rank" INTEGER NOT NULL,
    "isChosen" BOOLEAN NOT NULL DEFAULT false,
    "chosenAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "recommendations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "daily_tasks" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "recommendationId" TEXT,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "points" INTEGER NOT NULL,
    "taskDate" DATE NOT NULL,
    "isCompleted" BOOLEAN NOT NULL DEFAULT false,
    "completedAt" TIMESTAMP(3),
    "weekNumber" INTEGER NOT NULL,
    "dayNumber" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "daily_tasks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "income_logs" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "incomeStreamId" TEXT,
    "amountPkr" INTEGER NOT NULL,
    "source" "IncomeSource" NOT NULL,
    "description" TEXT,
    "clientName" TEXT,
    "earnedDate" DATE NOT NULL,
    "isFirstEarning" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "income_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "streaks" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "currentStreak" INTEGER NOT NULL DEFAULT 0,
    "longestStreak" INTEGER NOT NULL DEFAULT 0,
    "totalPoints" INTEGER NOT NULL DEFAULT 0,
    "lastActiveDate" DATE,
    "isFrozen" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "streaks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "posts" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "likesCount" INTEGER NOT NULL DEFAULT 0,
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "posts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_milestones" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" "MilestoneType" NOT NULL,
    "amountPkr" INTEGER,
    "achievedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isPublic" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "user_milestones_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "share_card_views" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "platform" TEXT NOT NULL,
    "viewerIp" TEXT,
    "converted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "share_card_views_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "users_referralCode_key" ON "users"("referralCode");

-- CreateIndex
CREATE UNIQUE INDEX "onboarding_profiles_userId_key" ON "onboarding_profiles"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "income_streams_name_key" ON "income_streams"("name");

-- CreateIndex
CREATE UNIQUE INDEX "daily_tasks_userId_taskDate_dayNumber_key" ON "daily_tasks"("userId", "taskDate", "dayNumber");

-- CreateIndex
CREATE UNIQUE INDEX "streaks_userId_key" ON "streaks"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "user_milestones_userId_type_key" ON "user_milestones"("userId", "type");

-- AddForeignKey
ALTER TABLE "onboarding_profiles" ADD CONSTRAINT "onboarding_profiles_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recommendations" ADD CONSTRAINT "recommendations_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recommendations" ADD CONSTRAINT "recommendations_incomeStreamId_fkey" FOREIGN KEY ("incomeStreamId") REFERENCES "income_streams"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "daily_tasks" ADD CONSTRAINT "daily_tasks_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "daily_tasks" ADD CONSTRAINT "daily_tasks_recommendationId_fkey" FOREIGN KEY ("recommendationId") REFERENCES "recommendations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "income_logs" ADD CONSTRAINT "income_logs_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "income_logs" ADD CONSTRAINT "income_logs_incomeStreamId_fkey" FOREIGN KEY ("incomeStreamId") REFERENCES "income_streams"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "streaks" ADD CONSTRAINT "streaks_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "posts" ADD CONSTRAINT "posts_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_milestones" ADD CONSTRAINT "user_milestones_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "share_card_views" ADD CONSTRAINT "share_card_views_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
