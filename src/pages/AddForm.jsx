import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function AddForm(){
    
    const {roomId} = useParams();
    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [reservationDate, setReservationDate] = useState("");



    function saveReservation(){
        
        const reservations = JSON.parse(localStorage.getItem("reservations")) || [];
        const reservation = {
            id: Date.now(),
            roomId: roomId,
            fullName: fullName,
            reservationDate: reservationDate
        };

        const updatedReservations = [...reservations, reservation];
        localStorage.setItem(
            "reservations",
            JSON.stringify(updatedReservations)
        );
        navigate("/");
    }

    return (
        <div className="modal">
            <div className="modal-content">
                <h2>Create Reservation</h2>
                <div>
                    <label>Full Name</label>
                    <input type ="text" value ={fullName} 
                            onChange={(e)=> setFullName(e.target.value)}/>
                </div>
                <br/>

                <div>
                    <label>Reservation Date</label>
                    <input type ="date" value ={reservationDate}
                             onChange={(e)=> setReservationDate(e.target.value)}/>
                </div>
                <br/>

                <button onClick={saveReservation}>
                    Save
                </button>
                <button onClick={()=> navigate("/")}>
                    Cancel
                </button>
            </div>
        </div> 
    );

}

export default AddForm;
