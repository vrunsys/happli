import { Link } from "react-router";
import { AspectRatio } from "./ui/aspect-ratio";
import logo from "@/assets/happli-mark-white.svg";
import { Show, SignOutButton } from "@clerk/react";

export default function NavBar() {
  return (
    <nav className="container mx-auto flex items-center justify-between p-6">
      <Link to="/" className="flex items-center gap-2">
        <AspectRatio ratio={1} className="w-10">
          <img src={logo} alt="Happli Logo" className="object-cover" />
        </AspectRatio>
        <h1 className="text-2xl font-bold">Happli</h1>
      </Link>
      <div className="flex items-center gap-4">
        <Link to="/" className="text-lg font-medium text-gray-50">
          Back to home
        </Link>
        <Show when="signed-in">
            <SignOutButton/>
        </Show>
      </div>
    </nav>
  );
}
