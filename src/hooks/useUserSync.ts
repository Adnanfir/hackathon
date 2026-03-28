import { useUser } from "@clerk/clerk-react";
import { useMutation } from "convex/react";
import { useEffect, useRef } from "react";
import { api } from "../../convex/_generated/api";

/**
 * After Clerk authenticates, mirror identity into Convex `users` so projects reference stable Convex ids.
 */
export function useUserSync() {
  const { user, isLoaded } = useUser();
  const sync = useMutation(api.users.syncCurrentUser);
  const lastSynced = useRef<string | null>(null);

  useEffect(() => {
    if (!isLoaded || !user) return;

    const name =
      user.fullName ??
      user.username ??
      user.primaryEmailAddress?.emailAddress ??
      "Student";
    const email = user.primaryEmailAddress?.emailAddress ?? "";
    const key = `${user.id}:${email}:${name}`;

    if (lastSynced.current === key) return;
    lastSynced.current = key;

    void sync({
      name,
      email,
      skills: undefined,
      university: undefined,
    });
  }, [isLoaded, user, sync]);
}
