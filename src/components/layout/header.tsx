'use client';
import { SidebarTrigger } from '@/components/ui/sidebar';
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <Link href="/" className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6 text-primary"
          >
            <path d="M12 2a10 10 0 1 0 10 10" />
            <path d="M12 8v4l2 2" />
            <path d="m18 2-3 3" />
            <path d="m22 6-3 3" />
          </svg>
          <span className="font-headline text-xl font-bold">Cosmic Chronos</span>
        </Link>
      </div>
    </header>
  );
}
