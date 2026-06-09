import Link from "next/link";
import NextImage from "next/image";

export default function Hero() {
    return (
        <section
    className="
        min-h-[700px]
        flex items-center
        bg-gradient-to-r
        from-slate-950
        via-slate-900
        to-violet-950
        text-white
    "
>
            <div className="container mx-auto px-6">

                <div className="flex flex-col md:flex-row items-center justify-between gap-10">

                    {/* Lado Izquierdo */}
                    <div className="flex-1">
                        <h1 className="text-6xl font-extrabold leading-tight mb-6">
    Sistema de
    <span className="text-violet-400 block">
        Inventario Inteligente
    </span>
</h1>

                       <p className="text-slate-300 text-xl max-w-xl mb-8">
    Controla productos, stock y movimientos
    desde una plataforma moderna diseñada
    para empresas y negocios.
</p>

                        <div className="flex gap-4">
    <Link
        href="/login"
        className="
            bg-violet-600
            hover:bg-violet-700
            px-8 py-4
            rounded-xl
            font-semibold
            transition
        "
    >
        Iniciar Sesión
    </Link>

    <Link
        href="#features"
        className="
            border
            border-violet-500
            px-8 py-4
            rounded-xl
            hover:bg-violet-900/30
            transition
        "
    >
        Saber Más
    </Link>
</div>
                    </div>

                    {/* Lado Derecho */}
                    <div className="flex-1 flex justify-center">
                        <NextImage 
                        className="
    rounded-tl-[500px]
    
    shadow-2xl
    border
    border-violet-500/20
"
                            src="/images/inventarioPrincipal.jpg"
                            alt="Sistema de Inventario"
                           width={700}
height={700}
                        />
                    </div>

                </div>

            </div>
        </section>
    );
}