import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";

export default function Navbar() {
  return (
    <nav className="w-full bg-gray-800 text-white h-20 px-10 flex items-center justify-between border-b-4 border-cyan-500/30 shadow-md">

      {/* Left: Logo */}
      <div className="text-2xl font-extrabold tracking-wide cursor-pointer">DebateGame</div>

      {/* Center: Links */}
      <div className="flex gap-10 text-lg font-semibold">
        <NavigationMenu>
          <NavigationMenuList className="flex gap-10">
            <NavigationMenuItem>
              <NavigationMenuLink
                href="/"
                className="hover:text-cyan-400 transition"
              >
                Home
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink
                href="/about"
                className="hover:text-cyan-400 transition"
              >
                Topic
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink
                href="/leaderboard"
                className="hover:text-cyan-400 transition"
              >
                Leaderboard
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>

      {/* Right: Log in */}
      <div className="text-lg font-medium cursor-pointer hover:text-cyan-400 transition">
        Log in
      </div>
    </nav>
  );
}
