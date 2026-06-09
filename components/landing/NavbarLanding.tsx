import Link from "next/link";
import Image from "next/image";

export default function NavbarLanding() {
    return (
        <nav className="bg-slate-950 border-b border-violet-900/30 text-white h-20">
            <div className="container mx-auto h-full px-6">

                <div className="flex justify-between items-center h-full">

                    {/* Logo + Nombre */}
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

                    {/* Navegación */}
                    <div className="flex items-center gap-3">

                        <Link
                            href="/login"
                            className="
                                px-4 py-2
                                rounded-lg
                                hover:bg-slate-800
                                transition-all
                                duration-300
                            "
                        >
                            Iniciar Sesión
                        </Link>

                        <Link
                            href="/register"
                            className="
                                bg-violet-600
                                hover:bg-violet-700
                                px-5 py-2
                                rounded-lg
                                font-medium
                                shadow-lg
                                shadow-violet-900/30
                                transition-all
                                duration-300
                            "
                        >
                            Registrarse
                        </Link>

                    </div>

                </div>

            </div>
        </nav>
    );
}