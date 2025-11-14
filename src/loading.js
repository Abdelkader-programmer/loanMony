import "./style.css"

export default function loading(){
    return(
        <div className="w-full h-[100vh] bg-blue-950 z-50 shows fixed">
            <div className="w-full h-full grid lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-1">
                <div className="w-full"></div>
                <div className="w-full m-auto flex flex-col gap-10">
                    <h1 className="text-white text-center font-bold text-4xl font3">Loading . . .</h1>
                    <div className="w-[95%] h-[30px] rounded-full bg-white border-4 border-white m-auto">
                        <div className="w-full h-full bg-black rounded-full border-4 border-black animate"></div>
                    </div>
                </div>
                <div className="w-full"></div>
            </div>
        </div>
    )
}