export interface NavItem {
	title: string;
	href: string;
	icon?: string;
	badge?: number;
}

export const navItems: NavItem[] = [
	{ title: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
	{ title: 'Users', href: '/users', icon: 'Users' },
	{ title: 'Chat', href: '/chat', icon: 'MessageSquare' },
	{ title: 'Logs', href: '/logs', icon: 'FileText' },
	{ title: 'Integrations', href: '/integrations', icon: 'Plug' },
	{ title: 'Data', href: '/data', icon: 'Database' },
	{ title: 'Settings', href: '/settings', icon: 'Settings' },
	{ title: 'Admin', href: '/admin/users', icon: 'Shield' },
	{ title: 'Docs', href: '/docs', icon: 'Book' },
	{ title: 'Status', href: '/status', icon: 'Activity' }
];

