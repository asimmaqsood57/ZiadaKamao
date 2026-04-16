import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

export const SUBSCRIPTION_TIERS_KEY = 'subscriptionTiers';

export const RequireSubscription = (...tiers: string[]) => {
  return (target: any, key?: string, descriptor?: any) => {
    Reflect.defineMetadata(SUBSCRIPTION_TIERS_KEY, tiers, descriptor?.value ?? target);
    return descriptor ?? target;
  };
};

@Injectable()
export class SubscriptionGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredTiers = this.reflector.get<string[]>(
      SUBSCRIPTION_TIERS_KEY,
      context.getHandler(),
    );

    if (!requiredTiers || requiredTiers.length === 0) return true;

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) throw new ForbiddenException('Authentication required');
    if (!requiredTiers.includes(user.subscriptionTier)) {
      throw new ForbiddenException(
        `This feature requires ${requiredTiers.join(' or ')} subscription`,
      );
    }

    return true;
  }
}
