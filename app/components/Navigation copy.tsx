// import { Menu } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu";
// import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";

// import logo from "@/assets/logo.png";

// export function Navigation() {

//   return (
//     <nav className="sticky top-0 z-50 w-full bg-white shadow-md">
//       <div className="container flex h-20 items-center justify-between px-4">
//         {/* Logo */}
//         <a href="#" className="flex items-center space-x-3">
//           <img src={logo} alt="logo" className="w-12 h-12" />
//           <span className="font-bold text-xl text-gray-800">Masjid Al-Hidayah</span>
//         </a>

//         {/* Desktop Menu */}
//         <NavigationMenu>
//           <NavigationMenuList className="hidden md:flex items-center space-x-6">
//             <NavigationMenuItem>
//               <NavigationMenuLink href="#" className="font-medium text-gray-600 hover:text-blue-600 transition-colors">
//                 Home
//               </NavigationMenuLink>
//             </NavigationMenuItem>
//             <NavigationMenuItem>
//               <NavigationMenuLink href="#about" className="font-medium text-gray-600 hover:text-blue-600 transition-colors">
//                 About
//               </NavigationMenuLink>
//             </NavigationMenuItem>
//             <NavigationMenuItem>
//               <NavigationMenuLink href="#prayer-times" className="font-medium text-gray-600 hover:text-blue-600 transition-colors">
//                 Prayer Times
//               </NavigationMenuLink>
//             </NavigationMenuItem>
//             <NavigationMenuItem>
//               <NavigationMenuLink href="#contact" className="font-medium text-gray-600 hover:text-blue-600 transition-colors">
//                 Contact
//               </NavigationMenuLink>
//             </NavigationMenuItem>
//             <NavigationMenuItem>
//               <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-full transition-transform transform hover:scale-105">
//                 Donate
//               </Button>
//             </NavigationMenuItem>
//           </NavigationMenuList>
//         </NavigationMenu>

//         {/* Mobile: Hamburger Menu */}
//         <div className="flex items-center md:hidden">
//           <Sheet>
//             <SheetTrigger asChild>
//               <Button variant="ghost" size="icon" aria-label="Open menu">
//                 <Menu className="h-7 w-7 text-gray-700" />
//               </Button>
//             </SheetTrigger>
//             <SheetContent side="right" className="w-64 bg-white p-6">
//               <div className="flex flex-col h-full">
//                 <div className="flex items-center mb-8 space-x-2">
//                   <img src={logo} alt="logo" className="w-10 h-10" />
//                   <span className="font-bold text-lg text-gray-800">Masjid Al-Hidayah</span>
//                 </div>
//                 <nav className="flex flex-col space-y-4">
//                   <a href="#" className="font-medium text-gray-600 hover:text-blue-600 transition-colors">Home</a>
//                   <a href="#about" className="font-medium text-gray-600 hover:text-blue-600 transition-colors">About</a>
//                   <a href="#prayer-times" className="font-medium text-gray-600 hover:text-blue-600 transition-colors">Prayer Times</a>
//                   <a href="#contact" className="font-medium text-gray-600 hover:text-blue-600 transition-colors">Contact</a>
//                   <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-full mt-4">Donate</Button>
//                 </nav>
//               </div>
//             </SheetContent>
//           </Sheet>
//         </div>
//       </div>
//     </nav>
//   );
// }
