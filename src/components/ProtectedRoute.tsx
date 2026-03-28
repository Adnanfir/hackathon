import { useAuth } from "@clerk/clerk-react";
import { useConvexAuth } from "convex/react";
import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { ConvexAuthBlocked } from "./ConvexAuthBlocked";

/**
 * Uses Clerk for “signed in” and Convex for “token accepted by backend”.
 * @see https://docs.convex.dev/auth/clerk#debugging-authentication
 */
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isLoaded, isSignedIn } = useAuth();
  const { isLoading: convexAuthLoading, isAuthenticated: convexAuthenticated } = useConvexAuth();
  const location = useLocation();

  if (!isLoaded) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-slate-500">
        Loading…
      </div>
    );
  }

  if (!isSignedIn) {
    return <Navigate to="/sign-in" replace state={{ from: location.pathname }} />;
  }

  // Clerk session exists; wait for Convex to fetch/validate the Clerk JWT.
  if (convexAuthLoading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-slate-500">
        Connecting to Convex…
      </div>
    );
  }

  if (!convexAuthenticated) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-4">
        <ConvexAuthBlocked />
      </div>
    );
  }

  return <>{children}</>;
}
