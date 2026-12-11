import { Button } from "@/components/ui/button";
import { GoogleLogoIcon } from "@phosphor-icons/react";
import { useSignIn } from "@clerk/react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

const URL_ERRORS: Record<string, string> = {
  denied:
    "You declined to share your Google details. Happli needs your name and email to sign you in.",
  cancelled: "Google sign-in was cancelled. Try again?",
};

export default function GoogleSignInButton() {
  const { signIn } = useSignIn();
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [clickError, setClickError] = useState<string | null>(null);

  // Derived from the URL: no effect needed
  const error =
    clickError ?? URL_ERRORS[searchParams.get("error") ?? ""] ?? null;

  // Back button from Google restores this page from bfcache with the button still disabled
  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => e.persisted && setLoading(false);
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  const handleClick = async () => {
    if (!signIn) return;
    setLoading(true);
    setClickError(null);
    setSearchParams({}, { replace: true }); // clear ?error

    let message: string | null;
    try {
      const { error } = await signIn.sso({
        strategy: "oauth_google",
        redirectCallbackUrl: "/sso-callback",
        redirectUrl: "/",
      });
      message = error ? error.message || "Auth failed" : null;
    } catch {
      message = "Unable to sign in. Please try again.";
    }
    // Success redirects away, so only reset on failure
    if (message) {
      setClickError(message);
      setLoading(false);
    }
  };

  return (
    <>
      <Button
        className="w-full bg-white text-black hover:bg-gray-200 text-center p-6 text-lg cursor-pointer"
        onClick={handleClick}
        disabled={loading}
      >
        <GoogleLogoIcon className="size-6" /> Continue with Google
      </Button>
      {error && <p className="mt-2 text-red-500 text-sm">{error}</p>}
    </>
  );
}
