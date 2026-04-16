import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
export declare const SUBSCRIPTION_TIERS_KEY = "subscriptionTiers";
export declare const RequireSubscription: (...tiers: string[]) => (target: any, key?: string, descriptor?: any) => any;
export declare class SubscriptionGuard implements CanActivate {
    private readonly reflector;
    constructor(reflector: Reflector);
    canActivate(context: ExecutionContext): boolean;
}
