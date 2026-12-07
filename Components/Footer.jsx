import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaSquareFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
    return (
        <footer className="border-t border-white/10 bg-black text-white">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-7 px-5 py-8 sm:px-8 md:flex-row md:justify-between md:py-10">
                <Link href="/" aria-label="Go to homepage" className="transition-opacity hover:opacity-80">
                    <Image
                        src="/Group 1.png"
                        alt="Bloggers"
                        width={120}
                        height={50}
                        className="h-auto w-28 brightness-0 invert"
                    />
                </Link>

                <p className="text-center text-sm text-gray-400">
                    &copy; {new Date().getFullYear()} Bloggers. All rights reserved.
                </p>

                <div className="flex items-center gap-3" aria-label="Social media links">
                    <a
                        href="https://www.facebook.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                        className="grid size-10 place-items-center rounded-full border border-white/15 text-gray-300 transition duration-200 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-black"
                    >
                        <FaSquareFacebook size={18} />
                    </a>
                    <a
                        href="https://www.instagram.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="grid size-10 place-items-center rounded-full border border-white/15 text-gray-300 transition duration-200 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-black"
                    >
                        <FaInstagram size={18} />
                    </a>
                    <a
                        href="https://x.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="X"
                        className="grid size-10 place-items-center rounded-full border border-white/15 text-gray-300 transition duration-200 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-black"
                    >
                        <FaXTwitter size={18} />
                    </a>
                </div>
            </div>
        </footer>
    )
}

export default Footer
