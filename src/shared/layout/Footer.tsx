import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, ArrowUpRight, ShoppingBag } from 'lucide-react';

export function Footer() {
    return (
        <footer className="mt-auto bg-[#171717] text-white">
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                {/* Main Footer */}
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Brand */}
                    <div className="space-y-5">
                        <Link
                            to="/"
                            className="inline-block text-3xl font-extrabold tracking-[-0.06em]"
                        >
                            STORE<span className="text-[#B58A5A]">.</span>
                        </Link>

                        <p className="max-w-xs text-sm leading-7 text-[#A3A3A3]">
                            Discover your style. Explore timeless pieces and modern fashion designed
                            for every moment.
                        </p>

                        <div className="flex items-center gap-3">
                            {[Instagram, Facebook, Twitter].map((Icon, index) => (
                                <a
                                    key={index}
                                    href="#"
                                    aria-label={['Instagram', 'Facebook', 'Twitter'][index]}
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#404040] text-[#A3A3A3] transition-all hover:border-[#B58A5A] hover:bg-[#B58A5A] hover:text-white"
                                >
                                    <Icon size={17} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Shopping */}
                    <div>
                        <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.15em] text-[#B58A5A]">
                            Shopping
                        </h3>

                        <ul className="space-y-4 text-sm text-[#A3A3A3]">
                            <li>
                                <Link to="/products" className="transition-colors hover:text-white">
                                    All Products
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/categories"
                                    className="transition-colors hover:text-white"
                                >
                                    Categories
                                </Link>
                            </li>
                            <li>
                                <Link to="/cart" className="transition-colors hover:text-white">
                                    Shopping Cart
                                </Link>
                            </li>
                            <li>
                                <Link to="/orders" className="transition-colors hover:text-white">
                                    My Orders
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.15em] text-[#B58A5A]">
                            Customer Care
                        </h3>

                        <ul className="space-y-4 text-sm text-[#A3A3A3]">
                            <li>
                                <Link to="/profile" className="transition-colors hover:text-white">
                                    My Account
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="mailto:support@storeapp.com"
                                    className="transition-colors hover:text-white"
                                >
                                    Contact Us
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Brand Message */}
                    <div>
                        <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.15em] text-[#B58A5A]">
                            Our Philosophy
                        </h3>

                        <p className="text-sm leading-7 text-[#A3A3A3]">
                            Fashion is more than what you wear. It is how you express yourself. Find
                            pieces that reflect who you are.
                        </p>

                        <Link
                            to="/products"
                            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#B58A5A]"
                        >
                            Explore Collection
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#333333] pt-7 text-center sm:flex-row sm:text-left">
                    <p className="text-xs text-[#737373]">
                        Â© {new Date().getFullYear()} StoreApp. All rights reserved.
                    </p>

                    <div className="flex items-center gap-2 text-xs text-[#737373]">
                        <ShoppingBag size={15} className="text-[#B58A5A]" />
                        <span>Style made simple.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
