import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import GoogleSignInButton from "@/components/GoogleSignInButton";
import { CheckIcon } from "@phosphor-icons/react";

const PERKS = [
  "We never apply on your behalf.",
  "Your resume stays private. Delete it any time.",
  "Two job alerts a day at most.",
];

export default function Auth() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-24">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-col justify-center gap-4">
          <CardTitle className="text-4xl">Sign in to Happli</CardTitle>
          <CardDescription className="text-muted-foreground text-lg">
            Job matches for junior developers, scored against your skills every 6 hours.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <GoogleSignInButton />
        </CardContent>
        <CardFooter>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            {PERKS.map((perk) => (
              <li key={perk} className="flex items-center gap-2">
                <CheckIcon size={16} />
                {perk}
              </li>
            ))}
          </ul>
        </CardFooter>
      </Card>
    </div>
  );
}
