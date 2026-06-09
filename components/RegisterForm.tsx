import Link from "next/link";

export default function RegisterForm() {
    return (
        <main
            className="
                min-h-screen
                bg-gradient-to-br
                from-slate-950
                via-slate-900
                to-violet-950
                flex
                items-center
                justify-center
                px-4
            "
        >
            <div
                className="
                    w-full
                    max-w-md
                    bg-slate-900/80
                    backdrop-blur-md
                    border
                    border-violet-500/20
                    rounded-3xl
                    p-8
                    shadow-2xl
                "
            >
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">
                        Crear Cuenta
                    </h1>

                    <p className="text-slate-400">
                        Regístrate para comenzar a gestionar tu inventario
                    </p>
                </div>

                <form className="space-y-5">

                    <div>
                        <label className="block text-sm text-slate-300 mb-2">
                            Nombre Completo
                        </label>

                        <input
                            type="text"
                            placeholder="Juan Pérez"
                            className="
                                w-full
                                px-4
                                py-3
                                rounded-xl
                                bg-slate-800
                                border
                                border-slate-700
                                text-white
                                outline-none
                                focus:border-violet-500
                            "
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-slate-300 mb-2">
                            Correo Electrónico
                        </label>

                        <input
                            type="email"
                            placeholder="correo@ejemplo.com"
                            className="
                                w-full
                                px-4
                                py-3
                                rounded-xl
                                bg-slate-800
                                border
                                border-slate-700
                                text-white
                                outline-none
                                focus:border-violet-500
                            "
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-slate-300 mb-2">
                            Usuario
                        </label>

                        <input
                            type="text"
                            placeholder="Ingresa un usuario"
                            className="
                                w-full
                                px-4
                                py-3
                                rounded-xl
                                bg-slate-800
                                border
                                border-slate-700
                                text-white
                                outline-none
                                focus:border-violet-500
                            "
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-slate-300 mb-2">
                            Contraseña
                        </label>

                        <input
                            type="password"
                            placeholder="••••••••"
                            className="
                                w-full
                                px-4
                                py-3
                                rounded-xl
                                bg-slate-800
                                border
                                border-slate-700
                                text-white
                                outline-none
                                focus:border-violet-500
                            "
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-slate-300 mb-2">
                            Confirmar Contraseña
                        </label>

                        <input
                            type="password"
                            placeholder="••••••••"
                            className="
                                w-full
                                px-4
                                py-3
                                rounded-xl
                                bg-slate-800
                                border
                                border-slate-700
                                text-white
                                outline-none
                                focus:border-violet-500
                            "
                        />
                    </div>

                    <button
                        type="submit"
                        className="
                            w-full
                            bg-violet-600
                            hover:bg-violet-700
                            text-white
                            font-semibold
                            py-3
                            rounded-xl
                            transition
                        "
                    >
                        Crear Cuenta
                    </button>

                </form>

                <div className="mt-6 text-center">

                    <p className="text-slate-400">
                        ¿Ya tienes cuenta?
                    </p>

                    <Link
                        href="/login"
                        className="
                            text-blue-400
                            hover:text-blue-300
                            font-medium
                        "
                    >
                        Iniciar Sesión
                    </Link>

                </div>

            </div>
        </main>
    );
}