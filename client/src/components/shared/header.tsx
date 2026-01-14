// packages
import { Link, useLocation } from "react-router-dom";
import { MenuIcon, PenBoxIcon, SendIcon, User2Icon } from "lucide-react";

// components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/toggle-theme";

// local modules
import { cn } from "@/lib/utils";

type NavLink = {
  href: string;
  label: string;
};

const nav_links: NavLink[] = [
  {
    href: "/",
    label: "Home",
  },
  {
    href: "/categories",
    label: "Categories",
  },
  {
    href: "/tags",
    label: "Tags",
  },
  {
    href: "/drafts",
    label: "Drafts",
  },
];

export function Header() {
  const location = useLocation();

  return (
    <header className="bg-background sticky top-0 z-10 h-16 border-b">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4">
        <Link
          to={"/"}
          className="flex items-center gap-1.5 font-semibold capitalize"
        >
          <SendIcon size={17} />
          Sharenode
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          {nav_links.map((d: NavLink) => (
            <Link
              to={d.href}
              key={d.href}
              /* className="hover:text-muted-foreground text-sm font-medium underline underline-offset-4 transition-all" */
              className={cn(
                buttonVariants({
                  size: "sm",
                  variant: location.pathname === d.href ? "secondary" : "ghost",
                }),
              )}
            >
              {d.label}
            </Link>
          ))}
          <Link
            to={"/write-blog"}
            className={cn(
              buttonVariants({
                size: "sm",
                variant: "default",
              }),
            )}
          >
            <PenBoxIcon />
            Write
          </Link>
          <Link
            to={"/profile"}
            className={cn(
              buttonVariants({ size: "icon", variant: "secondary" }),
            )}
          >
            <User2Icon />
          </Link>
          <ThemeToggle />
        </nav>
        <nav className="flex items-center gap-2 md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                buttonVariants({
                  size: "icon",
                  variant: "outline",
                }),
              )}
            >
              <MenuIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="mr-4">
              {nav_links.map((d) => (
                <DropdownMenuItem
                  key={d.href}
                  asChild
                  className="cursor-pointer"
                >
                  <Link to={d.href}>{d.label}</Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Link
                  to={"/write-blog"}
                  className={cn(
                    buttonVariants({
                      size: "sm",
                    }),
                    "w-full",
                  )}
                >
                  <PenBoxIcon className="stroke-primary-foreground" />
                  Write Blog
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link
                  to={"/profile"}
                  className={cn(
                    buttonVariants({
                      size: "sm",
                      variant: "secondary",
                    }),
                    "w-full",
                  )}
                >
                  <User2Icon className="stroke-secondary-foreground" />
                  Profile
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
