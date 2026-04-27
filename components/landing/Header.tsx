"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MenuIcon } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  console.log(pathname, "pathname");

  return (
    <header className="pt-5">
      <nav className=" w-[95%] mx-auto bg-white shadow/0  border-b border-gray-200/75  ">
        <div className="flex items-center justify-between md:w-3/4 mx-auto ">
          <Link href={"/"} className="hidden md:block">
            {" "}
            <Image
              src={"/logo2.png"}
              width={150}
              height={150}
              alt="Logo Domeo"
            />
          </Link>
          <Link href={"/"} className=" md:hidden">
            <Image
              src={"/logo2.png"}
              width={100}
              height={100}
              alt="Logo Domeo"
            />
          </Link>
          <div className="space-x-8 text-gray-500 hidden md:flex">
            <Link
              href={"/services"}
              className={`${pathname === "/services" ? " border-b-2 border-primary-light text-primary" : ""}`}
            >
              Services
            </Link>
            <Link
              href={"/how-it-works"}
              className={`${pathname === "/how-it-works" ? " border-b-2 border-primary-light text-primary" : ""}`}
            >
              Comment ça marche
            </Link>
            <Link
              href={"/about"}
              className={`${pathname === "/about" ? " border-b-2 border-primary-light text-primary" : ""}`}
            >
              À propos
            </Link>
            <Link
              href={"/contact-us"}
              className={`${pathname === "/contact-us" ? " border-b-2 border-primary-light text-primary" : ""}`}
            >
              Contact
            </Link>
          </div>
          <div className="hidden md:flex space-x-6 items-center text-sm">
            <Link href={""} className="text-gray-500">
              Espace client
            </Link>
            <Link
              href={""}
              className="flex items-center bg-primary text-white py-2 px-4 rounded-xl"
            >
              <span>Devis client</span> <ArrowUpRight />
            </Link>
          </div>
          <button className="mr-6 md:hidden text-primary-light">
            <MenuIcon />
          </button>
        </div>
      </nav>
    </header>
  );
}
