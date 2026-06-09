import RegisterForm from "@/components/RegisterForm";
import Link from "next/link";
import Image from "next/image";

export default function RegisterPage() {
    return (
        <>
            <nav className="bg-slate-950 border-b border-violet-900/30 text-white h-20">
                <div className="container mx-auto h-full px-6">

                    <div className="flex justify-between items-center h-full">

                        <Link
                            href="/"
                            className="flex items-center gap-3"
                        >
                            <Image
                                src="/images/logo.jpg"
                                alt="Logo Sistema Inventario"
                                width={45}
                                height={45}
                                priority
                                className="rounded-full object-cover"
                            />

                            <span className="text-xl font-bold">
                                Inventory System
                            </span>
                        </Link>

                    </div>

                </div>
            </nav>

            <RegisterForm />
        </>
    );
}