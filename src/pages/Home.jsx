import {useState, useEffect} from "react";
import { useNavigate } from "react-router-dom";
import ReservationTable from "../components/ReservationTable";
import RoomTable from "../components/RoomTable";

function Home(){

    const [rooms] = useState([
        {
            id: 1,
            name: "Conference room",
            capacity: 15,
            roomType: "Meeting",
            isAvailable: true
        },
        {
            id: 2,
            name: "Conference Room",
            capacity: 10,
            roomType: "Meeting",
            isAvailable: true
        },
        {
            id: 3,
            name: "Training Room",
            capacity: 20,
            roomType: "Training",
            isAvailable: true
        },
        {
            id: 4,
            name: "Office Room",
            capacity: 5,
            roomType: "Office",
            isAvailable: true
        }
    ]);

    const [reservations, setReservations] = useState([]);

    useEffect(() =>{
        const savedReservations = JSON.parse(localStorage.getItem("reservations")) || [];
        setReservations(savedReservations);
    }, []);


    function deleteReservation(id) {
        const updatedReservations = reservations.filter(reservation => reservation.id !== id);

        setReservations(updatedReservations);
        localStorage.setItem(
            "reservations",
            JSON.stringify(updatedReservations)
        );
    }

    return (
        <div>
            <h1>Booking</h1> 
            <hr /> 
            <RoomTable rooms={rooms}/>
            <ReservationTable reservations={reservations} deleteReservation={deleteReservation}/>
        </div>
    )
}

export default Home;