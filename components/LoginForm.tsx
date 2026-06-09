import Link from "next/link";

export default function LoginForm() {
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
                        Bienvenido
                    </h1>

                    <p className="text-slate-400">
                        Ingresa para acceder al sistema
                    </p>

                </div>

                <form className="space-y-5">

                    <div>
                        <label
                            className="
                                block
                                text-sm
                                text-slate-300
                                mb-2
                            "
                        >
                            Usuario
                        </label>

                        <input
                            type="text"
                            placeholder="Ingresa tu usuario"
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
                        <label
                            className="
                                block
                                text-sm
                                text-slate-300
                                mb-2
                            "
                        >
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
                        Iniciar Sesión
                    </button>

                </form>

                <div className="mt-6 text-center">

                    <p className="text-slate-400">
                        ¿No tienes cuenta?
                    </p>

                    <Link
                        href="/register"
                        className="
                            text-blue-400
                            hover:text-blue-300
                            font-medium
                        "
                    >
                        Registrarse
                    </Link>

                </div>

            </div>
        </main>
    );
}