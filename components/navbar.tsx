import Link from "next/link";
import { getSession } from "@/lib/session";
import { Button } from "./ui/button";
import { LogIn } from "lucide-react";
import NavUser from "./nav-user";

export default async function Navbar() {
  const session = await getSession();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 items-center justify-between px-5 max-w-2xl">
        <Link
          href={"/"}
          className="flex items-center gap-2 font-serif text-lg font-bold tracking-tight text-foreground"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
            PK
          </span>
          <span>PesenKuy</span>
        </Link>

        <div className="flex items-center gap-2">
          {session?.user ? (
            <NavUser user={session.user} />
          ) : (
            <Button
              asChild
              size="sm"
              className="rounded-full gap-1.5"
            >
              <Link href="/login">
                <LogIn className="size-3.5" />
                Masuk
              </Link>
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
