// "use client"

// import Link from "next/link"

// import {
//   NavigationMenu,
//   NavigationMenuItem,
//   NavigationMenuList,
// } from "@/components/ui/navigation-menu"

// import {
//   Avatar,
//   AvatarFallback,
//   AvatarImage,
// } from "@/components/ui/avatar"

// export default function Navbar() {
//   return (
//     <nav className="w-full border-b">
//       <div className="mx-auto grid h-14 max-w-7xl grid-cols-3 items-center px-4">



//         <div className="justify-self-start">
//           <Link href="/" className="text-lg font-semibold">
//             MyApp
//           </Link>
//         </div>


//         <NavigationMenu className="justify-self-center">
//           <NavigationMenuList className="flex gap-6">
//             <NavigationMenuItem>
//               <Link href="/about" className="text-sm font-medium hover:underline">
//                 About
//               </Link>
//             </NavigationMenuItem>

//             <NavigationMenuItem>
//               <Link href="/blog" className="text-sm font-medium hover:underline">
//                 Blog
//               </Link>
//             </NavigationMenuItem>
//           </NavigationMenuList>
//         </NavigationMenu>

//         <div className="justify-self-end">
//           <Avatar className="h-8 w-8">
//             <AvatarImage src="https://github.com/shadcn.png" />
//             <AvatarFallback>CN</AvatarFallback>
//           </Avatar>
//         </div>

//       </div>
//     </nav>
//   )
// }


"use client";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import {DropdownMenuTrigger,DropdownMenu,DropdownMenuContent,DropdownMenuItem,DropdownMenuSeparator,DropdownMenuGroup} from "@/components/ui/dropdown-menu"
import { BadgeCheckIcon,CreditCardIcon,BellIcon,LogOutIcon } from "lucide-react";


export default function Navbar() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <nav className="flex items-center justify-between border-b px-6 py-3">
      <h2 className="text-lg font-semibold"> Jersey vala</h2>

      <div className="flex gap-4">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/users">Users</Link>
        <Link href="/Cricket">Cricket</Link>
        <Link href="/Football">Football</Link>
        <Link href="/Basketball">Basketball</Link>
        <Link href="/Hockey">Hockey</Link>
        <Button className="bg-blue-500 hover:bg-blue-600 text-white"variant="outline" size="sm" onClick={handleLogout}>
          Logout
        </Button>
          <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
            <AvatarFallback>LR</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <BadgeCheckIcon />
            Account
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CreditCardIcon />
            Billing
          </DropdownMenuItem>
          <DropdownMenuItem>
            <BellIcon />
            Notifications
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOutIcon />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
        
      </div>
    </nav>
  );
}
