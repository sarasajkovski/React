import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditForm(){

    const {id} = useParams();
    const navigate = useNavigate();
    const [fullName, setFullName] = useState("");
    const [reservationDate, setReservationDate] = useState("");

    useEffect(() => {
        const reservations = JSON.parse(localStorage.getItem("reservations")) || [];
        const reservation = reservations.find("r => r.id === Number(id)");

        if(reservation){
            setFullName(reservation.fullName);
            setReservationDate(reservation.reservationDate);
        }

        }, [id]);


    function updateReservation() {

        const reservations = JSON.parse(localStorage.getItem("reservations")) || [];
        const updatedReservations = reservations.map(reservation => {
            if(reservation.id === Number(id)){
                return {
                    ...reservation,
                    fullName: fullName,
                    reservationDate: reservationDate
                };
            }

            return reservation;
        });

        localStorage.setItem( 
            "reservations", JSON.stringify(updatedReservations) 
        );

        navigate("/");
    }

    return(
        <div className="modal">
            <div className="modal-content">
                <h2>Edit Reservation</h2>
                <div>
                    <label>Full Name</label>
                    <input type="text" value={fullName} 
                           onChange={(e)=>setFullName(e.target.value)}/>
                </div>
                <br/>

                <div>
                    <label>Date</label>
                    <input type="date" value={reservationDate} 
                           onChange={(e)=>setReservationDate(e.target.value)}/>
                </div>
                <br/>

                <button onClick={updateReservation}>
                    Save changes
                </button>
                <button onClick={()=> navigate("/")}>
                    Cancel
                </button>
            </div>
        </div>
    );  
}

export default EditForm;
