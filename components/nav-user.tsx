'use client'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { ChevronsUpDown, LogIn } from 'lucide-react'
import Link from 'next/link'
import { Button } from './ui/button'
import { useLogout } from '@/hooks/use-logout'
export default function NavUser({ user }: { user: { name: string, email: string, role: string } }) {
	const { logout, isPending } = useLogout()
	if (!user) {
		return (
			<Button variant="outline" asChild>
				<Link href="/login">
					<LogIn className="size-4" />
					Login
				</Link>
			</Button>
		)
	}


	return (
		<DropdownMenu modal>
			<DropdownMenuTrigger>
				<div className='flex gap-2 items-center cursor-pointer'>

					<Avatar>
						<AvatarImage src={undefined} alt={"User"} />
						<AvatarFallback className="rounded-lg">CN</AvatarFallback>
					</Avatar>
					<div className="flex flex-col items-start ">
						<span>{user.name}</span>
					</div>
				</div>

			</DropdownMenuTrigger>

			<DropdownMenuContent
				className="w-[--radix-dropdown-menu-trigger-width] min-w-64 rounded-lg"
				align="end"
				sideOffset={4}
			>
				<DropdownMenuGroup>
					<DropdownMenuItem asChild>
						<Link href={`/dashboard/${user.role.toLowerCase()}`}>Dashboard</Link>
					</DropdownMenuItem>
					<DropdownMenuItem asChild>
						<Link href={`/dashboard/${user.role.toLowerCase()}/profile`}>Profile</Link>
					</DropdownMenuItem>
				</DropdownMenuGroup>
				<DropdownMenuSeparator />
				<DropdownMenuGroup>
					<DropdownMenuItem disabled={isPending} onClick={async () => {
						console.log("hit");
						await logout()

					}}>
						Logout
					</DropdownMenuItem>
				</DropdownMenuGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
