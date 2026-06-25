import { useState, useEffect } from "react";

function EditForm({reservation, updateReservation, closeForm}){
    const [fullName, setFullName] = useState("");
    const [reservationDate, setReservationDate] = useState("");

    useEffect(() => {
        if (reservation) {
            setFullName(reservation.fullName);
            setReservationDate(reservation.reservationDate);
        }
    }, [reservation]);

    function handleUpdate() {
        const updatedReservation = {
            id: reservation.id,
            roomId: reservation.roomId,
            fullName: fullName,
            reservationDate: reservationDate
        };
        updateReservation(updatedReservation);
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

                <button onClick={handleUpdate}>
                    Save changes
                </button>
                <button onClick={closeForm}>
                    Cancel
                </button>
            </div>
        </div>
    );  
}

export default EditForm;
