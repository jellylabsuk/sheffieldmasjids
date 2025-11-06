import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import Image from "next/image";

export function Navigation() {
  return (
    <nav className=" w-full bg-gray-200 shadow-lg ">
      <div className="container flex h-20 items-center justify-start gap-2 px-4">

        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <Image src="/assets/masjid_icon.png" alt="logo" width={48} height={48} />

        </a>
        <h1 className="font-bold text-2xl text-black tracking-wide ">
          Baitulmukarram
        </h1>

        {/* Desktop Menu */}
        {/* <NavigationMenu>
          <NavigationMenuList className="hidden md:flex items-center gap-8">

            {["Home", "About", "Prayer Times", "Contact"].map((item) => (
              <NavigationMenuItem key={item}>
                <NavigationMenuLink
                  href={"#" + item.toLowerCase().replace(" ", "-")}
                  className="font-medium text-gray-700 hover:text-emerald-800 hover:underline underline-offset-4 transition"
                >
                  {item}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}

            <NavigationMenuItem>
              <Button className="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-6 py-2 rounded-full shadow-md hover:scale-105 transition">
                Donate
              </Button>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu> */}

        {/* Mobile Menu */}
        {/* <div className="md:hidden flex">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-7 h-7 text-emerald-900" />
              </Button>
            </SheetTrigger>

            <SheetContent side="right" className="w-64 bg-white/90 backdrop-blur-xl p-6">
              {/* Mobile Header */}
        {/* <div className="flex items-center gap-2 mb-6">
                <Image src="/assets/masjid_icon.png" alt="logo" width={40} height={40} />
                <span className="font-bold text-lg text-emerald-900">Baitulmukarram</span>
              </div>

           
              <nav className="flex flex-col gap-4">
                {["Home", "About", "Prayer Times", "Contact"].map((item) => (
                  <a
                    key={item}
                    href={"#" + item.toLowerCase().replace(" ", "-")}
                    className="font-medium text-gray-700 hover:text-emerald-800 transition"
                  >
                    {item}
                  </a>
                ))}

                <Button className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-2 rounded-full mt-4">
                  Donate
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>  */}
      </div>
    </nav>
  );
}
