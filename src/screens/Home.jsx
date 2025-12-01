import Header from "../components/header";

const Home = () => {
    return (
        <>
        <Header />
        <div className="min-h-screen text-white flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-6xl font-bold text-blue-400 mb-4">
                    Boris Angulo
                </h1>
                <p className="text-xl text-gray-300 mb-8">
                    Desarrollador Full Stack
                </p>
                <div className="flex gap-4 justify-center">
                    <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition-colors font-medium text-white">
                        Ver Proyectos
                    </button>
                    <button className="border-2 border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white px-6 py-3 rounded-lg transition-colors font-medium">
                        Contacto
                    </button>
                </div>
            </div>
        </div>
        </>
    );
};

export default Home;