// loading page ;
import LoadingPage from "./loading" ;
// header of page ;
import NameBank from "./name";

// side info from programmer ;
import SaidScio from "./saiedScio";

// side idea from work ;
import FormBank from "./form";

function App() {
return (
    <div>
        <div className="bg-blue-950 min-h-screen">
            <div>
                <LoadingPage />
            </div>
    {/* ------------------------------------------------------------------------------------------------------------- */}
            <header>
                <div>
                    <NameBank />
                </div>
            </header>
    {/* -------------------------------------------------------------------------------------------------------------- */}
            <section className="m-auto p-2">
                <div className="w-[80%] grid lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-1 m-auto mt-10 gap-2">
                    <div className="m-auto w-full lg:col-span-1 md:col-span-1">
                        <SaidScio />
                    </div>
                    <div className=" w-full lg:col-span-2 md:col-span-2">
                        <FormBank />
                    </div>
                </div>
            </section>
        </div>
    </div>
);
}

export default App;
