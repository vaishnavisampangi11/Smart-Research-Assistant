import React, { useEffect, useState } from 'react';
import Button from './Button';
import { Theme } from '../lib/theme';
import { ApiClient } from '../api';

type Props = { onNavigate: (route: string) => void; route: string };

interface User {
    id: string;
    email: string;
    username: string;
    role: string;
}

export default function Navbar({ onNavigate, route }: Props) {
    const [dark, setDark] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        Theme.init();
        setDark(document.documentElement.classList.contains('dark'));
        loadUser();
    }, []);

    const loadUser = async () => {
        try {
            const userData = await ApiClient.getMe();
            setUser(userData);
        } catch (error) {
            console.error('Failed to load user:', error);
        }
    };

    const handleLogout = async () => {
        await ApiClient.logout();
        window.location.href = '/login';
    };

    const isAdmin = user?.role === 'admin';

    return (
        <nav className="border-b bg-white/60 backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
            <div className="container flex h-14 items-center justify-between">
                <div className="flex items-center gap-4">
                    <button className="text-lg font-semibold" onClick={() => onNavigate('/')}>
                        Smart Research Assistant
                    </button>
                    <div className="hidden gap-3 md:flex">
                        <button className={route === '/' ? 'font-semibold' : 'opacity-80'} onClick={() => onNavigate('/')}>
                            Dashboard
                        </button>
                        <button className={route === '/upload' ? 'font-semibold' : 'opacity-80'} onClick={() => onNavigate('/upload')}>
                            Upload
                        </button>
                        <button className={route === '/ask' ? 'font-semibold' : 'opacity-80'} onClick={() => onNavigate('/ask')}>
                            Ask
                        </button>
                        <button className={route === '/history' ? 'font-semibold' : 'opacity-80'} onClick={() => onNavigate('/history')}>
                            History
                        </button>
                        {isAdmin && (
                            <button className={route === '/admin' ? 'font-semibold text-red-600' : 'opacity-80'} onClick={() => onNavigate('/admin')}>
                                Admin
                            </button>
                        )}
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        variant="secondary"
                        onClick={() => {
                            Theme.setDark(!dark);
                            setDark(!dark);
                        }}
                    >
                        {dark ? 'Light' : 'Dark'}
                    </Button>
                    <div className="relative">
                        <button
                            onClick={() => setMenuOpen((v) => !v)}
                            className="ml-2 h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white text-sm font-medium"
                            title={user?.username || 'User'}
                        >
                            {user?.username?.charAt(0).toUpperCase() || 'U'}
                        </button>
                        {menuOpen && (
                            <div className="absolute right-0 mt-2 w-48 rounded border bg-white p-2 text-sm shadow dark:border-slate-700 dark:bg-slate-900">
                                <div className="px-2 py-1 text-xs text-gray-500 border-b mb-1">
                                    {user?.email}
                                </div>
                                <button className="block w-full text-left px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800" onClick={() => onNavigate('/profile')}>
                                    Edit Profile
                                </button>
                                <button
                                    className="block w-full text-left px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
