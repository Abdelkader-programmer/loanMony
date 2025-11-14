import "./style.css"
import photo from "./img/money.jpg";

export default function SaidScio(){
    return(
        <>
        <div className="w-full bg-white border-4 border-black rounded-xl text-center">
            <h1 className="font text-2xl mt-5">Mony Bank</h1>
            <p className="font text-xl mt-5">By :</p>
            <p className="font2 text-2xl">Abdelkader El-Shehawy</p>
            <div className="mt-7 w-full flex justify-around p-2">
                <a href="https://web.facebook.com/abdelkader.el.shehawy.2025" target="_blank" rel="noopener noreferrer" title="Facebook"><i className="fa-brands fa-facebook-f w-[40px] h-[40px] text-white p-3 bg-blue-950 rounded-full hover:scale-110 duration-300"></i></a>
                <a href="https://github.com/Abdelkader-programmer" target="_blank" rel="noopener noreferrer" title="GitHub"><i className="fa-brands fa-github  w-[65px] h-[65px] hover:scale-110 duration-300"></i></a>
                <a href="https://www.linkedin.com/in/abdelkader-mahmoud-921805303/" target="_blank" rel="noopener noreferrer" title="LinkedIn"><i className="fa-brands fa-linkedin-in w-[40px] h-[40px] text-white p-3 bg-blue-800 rounded-full hover:scale-110 duration-300"></i></a>
                <a href="https://www.instagram.com/bboddaa9098/profilecard/?igsh=ZXhqcmM4MGxvcXcw" target="_blank" rel="noopener noreferrer" title="Instagram"><i className="fa-brands fa-instagram w-[40px] h-[40px] text-white p-3 bg-red-700 rounded-full hover:scale-110 duration-300" ></i></a>
            </div>
        </div>
        {/*--------------------------------------------*/}
        <div>
            <img src={photo} alt="img" className="w-full object-cover border-4 border-black rounded-xl mt-2" />
        </div>
        </>
    );
}