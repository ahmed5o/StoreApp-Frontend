import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ShoppingBag, UserRound, LogOut, LayoutDashboard } from 'lucide-react';

import { useAuth } from '@/features/auth/useAuth';

const NAV_LINKS = [
    { label: 'Products', to: '/products' },
    { label: 'Categories', to: '/categories' },
    { label: 'Cart', to: '/cart', icon: ShoppingBag },
    { label: 'Orders', to: '/orders' },
    { label: 'Profile', to: '/profile', icon: UserRound },
] as const;

export function Header() {
    const { user, isAuthenticated, logout, isAdmin } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    const navClass = ({ isActive }: { isActive: boolean }) =>
        `relative py-2 text-sm font-medium transition-colors duration-200
    after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#B58A5A]
    after:transition-all after:duration-200
    ${
        isActive
            ? 'text-[#171717] after:w-full'
            : 'text-[#737373] hover:text-[#171717] after:w-0 hover:after:w-full'
    }`;

    const actionButton =
        'inline-flex items-center justify-center gap-2 rounded-md bg-[#171717] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#B58A5A] active:scale-[0.98]';

    return (
        <header className="sticky top-0 z-40 border-b border-[#EAE7E2] bg-white/95 backdrop-blur-md">
            <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link
                    to="/"
                    onClick={closeMenu}
                    className="text-2xl font-extrabold tracking-[-0.06em] text-[#171717]"
                >
                    STORE<span className="text-[#B58A5A]">.</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-8 lg:flex">
                    {isAuthenticated &&
                        NAV_LINKS.map((link) => (
                            <NavLink key={link.to} to={link.to} className={navClass}>
                                {link.label}
                            </NavLink>
                        ))}

                    {isAuthenticated && isAdmin && (
                        <NavLink to="/admin" className={navClass}>
                            Admin
                        </NavLink>
                    )}
                </nav>

                {/* Desktop Actions */}
                <div className="hidden items-center gap-5 lg:flex">
                    {isAuthenticated ? (
                        <>
                            <div className="flex items-center gap-2 text-sm text-[#525252]">
                                <UserRound size={17} strokeWidth={1.8} />
                                <span className="font-medium">{user?.firstName || 'User'}</span>
                            </div>

                            <button
                                type="button"
                                onClick={logout}
                                className="flex items-center gap-2 text-sm font-medium text-[#737373] transition-colors hover:text-red-600"
                            >
                                <LogOut size={16} />
                                Sign Out
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="text-sm font-semibold text-[#404040] transition-colors hover:text-[#B58A5A]"
                            >
                                Sign In
                            </Link>

                            <Link to="/register" className={actionButton}>
                                Create Account
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                    className="rounded-md p-2 text-[#171717] transition-colors hover:bg-[#F5F3F0] lg:hidden"
                >
                    {menuOpen ? <X size={23} /> : <Menu size={23} />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {menuOpen && (
                <div className="border-t border-[#EAE7E2] bg-white px-5 py-5 shadow-lg lg:hidden">
                    <nav className="flex flex-col gap-1">
                        {isAuthenticated ? (
                            <>
                                {NAV_LINKS.map((link) => {
                                    const Icon = 'icon' in link ? link.icon : null;

                                    return (
                                        <NavLink
                                            key={link.to}
                                            to={link.to}
                                            onClick={closeMenu}
                                            className={({ isActive }) =>
                                                `flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium transition-colors ${
                                                    isActive
                                                        ? 'bg-[#F5F3F0] text-[#B58A5A]'
                                                        : 'text-[#525252] hover:bg-[#F5F3F0] hover:text-[#171717]'
                                                }`
                                            }
                                        >
                                            {Icon && <Icon size={18} />}
                                            {link.label}
                                        </NavLink>
                                    );
                                })}

                                {isAdmin && (
                                    <NavLink
                                        to="/admin"
                                        onClick={closeMenu}
                                        className="flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium text-[#525252] hover:bg-[#F5F3F0]"
                                    >
                                        <LayoutDashboard size={18} />
                                        Admin Dashboard
                                    </NavLink>
                                )}

                                <div className="mt-3 border-t border-[#EAE7E2] pt-4">
                                    <p className="mb-3 px-3 text-sm font-semibold text-[#171717]">
                                        Welcome, {user?.firstName || 'User'}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            closeMenu();
                                            logout();
                                        }}
                                        className="flex w-full items-center gap-3 rounded-md px-3 py-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                                    >
                                        <LogOut size={18} />
                                        Sign Out
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex flex-col gap-3">
                                <Link
                                    to="/login"
                                    onClick={closeMenu}
                                    className="rounded-md px-3 py-3 text-sm font-semibold text-[#404040] hover:bg-[#F5F3F0]"
                                >
                                    Sign In
                                </Link>

                                <Link
                                    to="/register"
                                    onClick={closeMenu}
                                    className={`${actionButton} w-full`}
                                >
                                    Create Account
                                </Link>
                            </div>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
}
