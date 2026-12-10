import { useNavigate } from "react-router";
import { useAuth, useClerk } from "@clerk/react-router";
import { saveLinkDraft, type LinkDraft } from "@/utils/link-draft";

/**
 * Takes what the visitor typed on the landing to the "New link" dialog:
 * straight to the dashboard when signed in, through sign-up otherwise
 * (Clerk sends them to the dashboard afterwards).
 */
export function useStartLink(): (draft: Partial<LinkDraft>) => void {
  const { isSignedIn } = useAuth();
  const clerk = useClerk();
  const navigate = useNavigate();

  return (draft) => {
    saveLinkDraft(draft);
    if (isSignedIn) navigate("/dashboard", { viewTransition: true });
    else if (clerk.loaded) clerk.openSignUp();
    // Clerk is still loading or got blocked: its page shows what's going on
    else window.location.assign("/sign-up");
  };
}
