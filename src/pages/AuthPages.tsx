import { SignIn, SignUp } from "@clerk/clerk-react";
import { useLocation } from "react-router-dom";

export function SignInPage() {
  const location = useLocation();
  const from = (location.state as { from?: string } | undefined)?.from ?? "/dashboard";

  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-12">
      <SignIn
        routing="path"
        path="/sign-in"
        signUpUrl="/sign-up"
        fallbackRedirectUrl={from}
      />
    </div>
  );
}

export function SignUpPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-12">
      <SignUp
        routing="path"
        path="/sign-up"
        signInUrl="/sign-in"
        fallbackRedirectUrl="/dashboard"
      />
    </div>
  );
}
