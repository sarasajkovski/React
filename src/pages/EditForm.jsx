import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";

function EditForm(){

    const {id} = useParams();
    const navigate = useNavigate();
    const [roomId, setRoomId] = useState(0);
    const [fullName, setFullName] = useState("");
    const [reservationDate, setReservationDate] = useState("");

    useEffect(() => {
        loadReservation();
    }, []);

    async function loadReservation(){
        try{
            const response = await api.get(`/Reservation/${id}`);
            setRoomId(response.data.roomId);
            setFullName(response.data.fullName);
            setReservationDate(response.data.reservationDate.substring(0, 10));
        } 
        catch (error){
            console.log(error);
        }
    }

    async function updateReservation() {

        const reservation = {
            id: Number(id),
            roomId: roomId,
            fullName: fullName,
            reservationDate: reservationDate,
            isAvailable: true
        };

        try{
            await api.put(`/Reservation/${id}`, reservation);
            navigate("/");
        }
        catch(error){
            console.log(error);
        }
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
                    <label>Reservation Date</label>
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
