import { useEffect, useRef } from "react";
import { ClerkProvider, SignIn, SignUp, useClerk, useUser, useAuth } from '@clerk/react';
import { setAuthTokenGetter } from "@workspace/api-client-react";
import { Switch, Route, useLocation, Router as WouterRouter, Redirect } from 'wouter';
import { QueryClient, QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { ManagerLayout } from "@/components/layout/manager-layout";
import { TenantLayout } from "@/components/layout/tenant-layout";
import NotFound from "@/pages/not-found";

import LandingPage from "@/pages/landing";

// Auth
function SignInPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-muted/30 px-4">
      <SignIn routing="path" path="/sign-in" signUpUrl="/sign-up" />
    </div>
  );
}

function SignUpPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-muted/30 px-4">
      <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" />
    </div>
  );
}

// Stubs for Manager pages
import Dashboard from "@/pages/dashboard";
import Properties from "@/pages/properties";
import PropertyDetail from "@/pages/properties/[id]";
import Tenants from "@/pages/tenants";
import TenantDetail from "@/pages/tenants/[id]";
import Receipts from "@/pages/receipts";
import Payments from "@/pages/payments";
import Maintenance from "@/pages/maintenance";
import Listings from "@/pages/listings";
import Applications from "@/pages/applications";
import Leases from "@/pages/leases";
import Messages from "@/pages/messages";
import Reports from "@/pages/reports";
import Settings from "@/pages/settings";

// Stubs for Tenant pages
import TenantDashboard from "@/pages/tenant/dashboard";
import TenantPay from "@/pages/tenant/pay";
import TenantMaintenance from "@/pages/tenant/maintenance";
import TenantMessages from "@/pages/tenant/messages";
import TenantDocuments from "@/pages/tenant/documents";

const queryClient = new QueryClient();

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string;
const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL as string | undefined;
const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

function stripBase(path: string): string {
  return basePath && path.startsWith(basePath)
    ? path.slice(basePath.length) || "/"
    : path;
}

if (!clerkPubKey) {
  throw new Error('Missing VITE_CLERK_PUBLISHABLE_KEY in .env file');
}

const clerkAppearance = {
  cssLayerName: "clerk",
  variables: {
    colorPrimary: "hsl(221, 83%, 53%)",
    colorForeground: "hsl(222.2, 84%, 4.9%)",
    colorBackground: "hsl(0, 0%, 100%)",
    colorInput: "hsl(0, 0%, 100%)",
    colorInputForeground: "hsl(222.2, 84%, 4.9%)",
    colorNeutral: "hsl(214.3, 31.8%, 91.4%)",
    colorDanger: "hsl(0, 84.2%, 60.2%)",
    fontFamily: "Inter, sans-serif",
    borderRadius: "0.5rem",
  },
  elements: {
    rootBox: "w-full flex justify-center",
    cardBox: "bg-white rounded-2xl w-[440px] max-w-full overflow-hidden border shadow-sm",
    card: "!shadow-none !border-0 !bg-transparent !rounded-none",
    footer: "!shadow-none !border-0 !bg-transparent !rounded-none",
  },
};

function ClerkQueryClientCacheInvalidator() {
  const { addListener } = useClerk();
  const { getToken } = useAuth();
  const queryClient = useQueryClient();
  const prevUserIdRef = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    setAuthTokenGetter(() => getToken());
    return () => setAuthTokenGetter(null);
  }, [getToken]);

  useEffect(() => {
    const unsubscribe = addListener(({ user }) => {
      const userId = user?.id ?? null;
      if (
        prevUserIdRef.current !== undefined &&
        prevUserIdRef.current !== userId
      ) {
        queryClient.clear();
      }
      prevUserIdRef.current = userId;
    });
    return unsubscribe;
  }, [addListener, queryClient]);

  return null;
}

function HomeRedirect() {
  const { isSignedIn, isLoaded } = useUser();
  if (!isLoaded) return null;
  if (isSignedIn) return <Redirect to="/dashboard" />;
  return <LandingPage />;
}

function ProtectedManagerRoute({ component: Component }: { component: React.ComponentType }) {
  const { isLoaded, isSignedIn, user } = useUser();
  
  if (!isLoaded) return null;
  if (!isSignedIn) return <Redirect to="/sign-in" />;
  
  // Basic tenant check - if role is tenant, redirect to tenant portal
  // Assume user.publicMetadata.role or similar, but for now we'll just show it.
  
  return (
    <ManagerLayout>
      <Component />
    </ManagerLayout>
  );
}

function ProtectedTenantRoute({ component: Component }: { component: React.ComponentType }) {
  const { isLoaded, isSignedIn } = useUser();
  
  if (!isLoaded) return null;
  if (!isSignedIn) return <Redirect to="/sign-in" />;
  
  return (
    <TenantLayout>
      <Component />
    </TenantLayout>
  );
}


function ClerkProviderWithRoutes() {
  const [, setLocation] = useLocation();

  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      proxyUrl={clerkProxyUrl}
      appearance={clerkAppearance}
      signInUrl={`${basePath}/sign-in`}
      signUpUrl={`${basePath}/sign-up`}
      routerPush={(to) => setLocation(stripBase(to))}
      routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
    >
      <QueryClientProvider client={queryClient}>
        <ClerkQueryClientCacheInvalidator />
        <TooltipProvider>
          <Switch>
            <Route path="/" component={HomeRedirect} />
            <Route path="/sign-in/*?" component={SignInPage} />
            <Route path="/sign-up/*?" component={SignUpPage} />
            
            {/* Manager Routes */}
            <Route path="/dashboard"><ProtectedManagerRoute component={Dashboard} /></Route>
            <Route path="/properties"><ProtectedManagerRoute component={Properties} /></Route>
            <Route path="/properties/:id"><ProtectedManagerRoute component={PropertyDetail} /></Route>
            <Route path="/tenants"><ProtectedManagerRoute component={Tenants} /></Route>
            <Route path="/tenants/:id"><ProtectedManagerRoute component={TenantDetail} /></Route>
            <Route path="/receipts"><ProtectedManagerRoute component={Receipts} /></Route>
            <Route path="/payments"><ProtectedManagerRoute component={Payments} /></Route>
            <Route path="/maintenance"><ProtectedManagerRoute component={Maintenance} /></Route>
            <Route path="/listings"><ProtectedManagerRoute component={Listings} /></Route>
            <Route path="/applications"><ProtectedManagerRoute component={Applications} /></Route>
            <Route path="/leases"><ProtectedManagerRoute component={Leases} /></Route>
            <Route path="/messages"><ProtectedManagerRoute component={Messages} /></Route>
            <Route path="/reports"><ProtectedManagerRoute component={Reports} /></Route>
            <Route path="/settings"><ProtectedManagerRoute component={Settings} /></Route>

            {/* Tenant Routes */}
            <Route path="/tenant"><ProtectedTenantRoute component={TenantDashboard} /></Route>
            <Route path="/tenant/pay"><ProtectedTenantRoute component={TenantPay} /></Route>
            <Route path="/tenant/maintenance"><ProtectedTenantRoute component={TenantMaintenance} /></Route>
            <Route path="/tenant/messages"><ProtectedTenantRoute component={TenantMessages} /></Route>
            <Route path="/tenant/documents"><ProtectedTenantRoute component={TenantDocuments} /></Route>

            <Route component={NotFound} />
          </Switch>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ClerkProvider>
  );
}

function App() {
  return (
    <WouterRouter base={basePath}>
      <ClerkProviderWithRoutes />
    </WouterRouter>
  );
}

export default App;
