import { createFileRoute, createRootRoute, type RouteApiMethods } from '@richie-router/react';
import type { AnyRoute } from '@richie-router/core';

export const RootRoute = createRootRoute({ component: () => null });
export const FileRoute = createFileRoute('/typed')({ component: () => null });

export type FileRouteApi = RouteApiMethods<typeof FileRoute>;
export type AnyRouteApi = RouteApiMethods<AnyRoute>;
