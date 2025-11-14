import Swal from 'sweetalert2';
import "sweetalert2/dist/sweetalert2.min.css";
import  {useState}  from "react" ;
export default function FormBank(){

    const [loanInput , setLoanInput] = useState({
        name : "",
        phone : "",
        age : "",
        employ : false ,
        amountMoney : "",
    });

    function handelFormSubmit(event){
        event.preventDefault()
        if(loanInput.age >= 18 && loanInput.age <= 70 && loanInput.phone.length >= 12){
            Swal.fire({
            title: "Acceptable",
            icon: "success",
            text: "I will give you the required amount of money .",
            draggable: true
        });
        }else{
        Swal.fire({
            title: "Unacceptable",
            icon: "error",
            text: "You will not receive the required amount of money .",
            draggable: true
        });
        }
    }

    const empty =
    loanInput.name === "" ||
    loanInput.phone === "" ||
    loanInput.age === "" ||
    loanInput.amountMoney === "" ;


    return(
        <div className="w-full bg-white border-4 border-black rounded-xl text-center p-5">
            <div className="flex gap-3 justify-center">
                <h1 className="text-2xl font-bold text-black mony">Get Money</h1>
                <i className="fa-solid fa-money-check-dollar w-[50px] h-[50px] text-green-700 -mt-1"></i>
            </div>
            <div>
                <form className="mt-5"  onSubmit={(e) => e.preventDefault()}>
                    {/* name */}
                    <div className="flex flex-col gap-2 ">
                        <label className="font text-xl">Your Name :</label>
                        <input value={loanInput.name} onChange={(event) =>{
                            setLoanInput({...loanInput , name:event.target.value})
                        }} type="text" placeholder="Name" className="w-[90%] p-2 border-2 border-gray-400 rounded-lg m-auto text-center font2 focus:border-2 focus:border-blue-900 focus:rounded-xl" />
                    </div>

                    {/* money */}
                    <div className="flex flex-col gap-2 mt-5 ">
                        <label className="font text-xl">Phone number :</label>
                        <input value={loanInput.phone} onChange={(event) =>{
                            setLoanInput({...loanInput , phone:event.target.value})
                        }} type="text" placeholder="Phone" className="w-[90%] p-2 border-2 border-gray-400 rounded-lg m-auto text-center font2 focus:border-2 focus:border-blue-900 focus:rounded-xl" />
                    </div>

                    {/* age */}
                    <div className="flex flex-col gap-2 mt-5 ">
                        <label className="font text-xl">Your Age :</label>
                        <input value={loanInput.age} onChange={(event) =>{
                            setLoanInput({...loanInput , age:event.target.value})
                        }} type="number" placeholder="Age" className="w-[90%] p-2 border-2 border-gray-400 rounded-lg m-auto text-center font2 focus:border-2 focus:border-blue-900 focus:rounded-xl" />
                    </div>

                    {/* employee */}
                    <div className="flex gap-2 mt-5 justify-center">
                        <label className="font text-xl">Your You Employee :</label>
                        <input checked={loanInput.employ} onChange={(event) =>{
                            setLoanInput({...loanInput , employ:event.target.checked})
                        }} type="checkbox" className="w-5 h-5 checked:accent-red-600 mt-1" />
                    </div>

                    {/* money & button */}
                    <div className="mt-5 grid lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-1">
                        <div className="w-full grid lg:col-span-2 md:col-span-2">
                            <label className="font text-xl">Your Salary :</label>
                            <select value={loanInput.amountMoney} onChange={(event) =>{
                                setLoanInput({...loanInput , amountMoney:event.target.value})
                            }} className="w-[90%] p-2 border-2 border-gray-400 rounded-lg m-auto text-center font2 focus:border-2 focus:border-blue-900 focus:rounded-xl mt-1">'
                                <option>Less Than 500$</option>
                                <option>Between 500$ And 2000$</option>
                                <option>Above 2000$</option>
                            </select>
                        </div>
                        {/* ************** */}
                        <div className="w-full lg:col-span-1 md:col-span-1">
                            <button id="submitButton" className={empty ? "disapled" : ""} disabled={empty} onClick={handelFormSubmit}><i className="fa-solid fa-money-bills w-[70px] h-[70px] text-green-800"></i></button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}