export default function Features() {
    return (
        <section
            id="features"
            className="py-24 bg-gradient-to-b from-slate-50 to-violet-50"
        >
            <div className="container mx-auto px-6">

                <h2 className="text-4xl font-bold text-center mb-4 text-slate-900">
                    Características Principales
                </h2>

                <p className="text-center text-slate-600 mb-16 max-w-2xl mx-auto">
                    Gestiona tu inventario de forma inteligente con herramientas
                    diseñadas para mantener el control de tus productos y stock.
                </p>

                <div className="grid md:grid-cols-3 gap-8">

                    {/* Tarjeta 1 */}
                    <div
                        className="
                            bg-white
                            p-8
                            rounded-3xl
                            shadow-lg
                            border border-violet-100
                            hover:-translate-y-2
                            hover:shadow-2xl
                            transition-all
                            duration-300
                        "
                    >
                        <div className="text-5xl mb-4">
                            📦
                        </div>

                        <h3 className="text-2xl font-semibold mb-3 text-violet-700">
                            Productos
                        </h3>

                        <p className="text-slate-600">
                            Registra, edita y administra todos los productos
                            de tu inventario desde una sola plataforma.
                        </p>
                    </div>

                    {/* Tarjeta 2 */}
                    <div
                        className="
                            bg-white
                            p-8
                            rounded-3xl
                            shadow-lg
                            border border-blue-100
                            hover:-translate-y-2
                            hover:shadow-2xl
                            transition-all
                            duration-300
                        "
                    >
                        <div className="text-5xl mb-4">
                            📊
                        </div>

                        <h3 className="text-2xl font-semibold mb-3 text-blue-700">
                            Reportes
                        </h3>

                        <p className="text-slate-600">
                            Visualiza información importante para tomar
                            decisiones basadas en datos reales.
                        </p>
                    </div>

                    {/* Tarjeta 3 */}
                    <div
                        className="
                            bg-white
                            p-8
                            rounded-3xl
                            shadow-lg
                            border border-violet-100
                            hover:-translate-y-2
                            hover:shadow-2xl
                            transition-all
                            duration-300
                        "
                    >
                        <div className="text-5xl mb-4">
                            📈
                        </div>

                        <h3 className="text-2xl font-semibold mb-3 text-violet-700">
                            Control de Stock
                        </h3>

                        <p className="text-slate-600">
                            Mantén un seguimiento preciso de entradas,
                            salidas y existencias disponibles.
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
}