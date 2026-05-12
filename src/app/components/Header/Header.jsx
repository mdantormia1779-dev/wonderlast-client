import Image from "next/image";
import Link from "next/link";
import { CgProfile } from "react-icons/cg";

const Header = () => {
    return (
        <div className="bg-white shadow-md">
            <nav className="flex justify-between items-center container mx-auto py-4 px-4">

                {/* Left Menu */}
                <ul className="flex gap-6 font-medium text-gray-700">
                    <li>
                        <Link href="/" className="hover:text-blue-600 transition">
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link href="/destination" className="hover:text-blue-600 transition">
                            Add Destination
                        </Link>
                    </li>
                    <li>
                        <Link href="/bookings" className="hover:text-blue-600 transition">
                            My Bookings
                        </Link>
                    </li>
                    <li>
                        <Link href="/admin" className="hover:text-blue-600 transition">
                            Admin
                        </Link>
                    </li>
                    <li>
                        <Link href="/alldestination" className="hover:text-blue-600 transition">
                           All Destination
                        </Link>
                    </li>
                </ul>

                {/* Logo */}
                <div className="flex items-center">
                    <Image
                        width={90}
                        height={90}
                        src="/assets/Wanderlast.png"
                        alt="WanderLastLogo"
                        className="object-contain"
                    />
                </div>

                {/* Right Menu */}
                <ul className="flex gap-4 items-center">

                    <li className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition cursor-pointer">
                        <CgProfile size={20} />
                        <Link href="/profile">Profile</Link>
                    </li>

                    <li>
                        <Link
                            href="/login"
                            className="px-4 py-1 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition"
                        >
                            Login
                        </Link>
                    </li>

                    <li>
                        <Link
                            href="/signup"
                            className="px-4 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
                        >
                            Sign Up
                        </Link>
                    </li>

                </ul>

            </nav>
        </div>
    );
};

export default Header;