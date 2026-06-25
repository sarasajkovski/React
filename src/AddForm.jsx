import { useState } from "react";

function AddForm({roomId, saveReservation, closeForm}){
    
    const [fullName, setFullName] = useState("");
    const [reservationDate, setReservationDate] = useState("");

    function handleSave(){
    
        const reservation = {
            id: Date.now(),
            roomId: roomId,
            fullName: fullName,
            reservationDate: reservationDate
        };
        saveReservation(reservation);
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

                <button onClick={handleSave}>
                    Save
                </button>
                <button onClick={closeForm}>
                    Cancel
                </button>
            </div>
        </div> 
    );

}

export default AddForm;
