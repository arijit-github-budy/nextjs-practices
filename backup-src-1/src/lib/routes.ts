// Centralized route configuration
export const ROUTE_CONFIG = {
  about: {
    component: () => import('../app/[locale]/about/page'),
    // Add more metadata here if needed
  },
  contact: {
    component: () => import('../app/[locale]/contact/page'),
  },
} as const;

export type RouteKey = keyof typeof ROUTE_CONFIG;

// Helper function to get all route keys
export const getRouteKeys = (): RouteKey[] => {
  return Object.keys(ROUTE_CONFIG) as RouteKey[];
};

// Helper function to load component dynamically
export const loadRouteComponent = async (routeKey: RouteKey) => {
  try {
    const routeConfig = ROUTE_CONFIG[routeKey];
    if (!routeConfig) {
      throw new Error(`Route configuration not found for: ${routeKey}`);
    }
    
    const module = await routeConfig.component();
    return module.default;
  } catch (error) {
    console.error(`Failed to load component for route: ${routeKey}`, error);
    throw error;
  }
};
