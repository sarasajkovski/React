import {useState, useEffect} from "react";
import { useNavigate } from "react-router-dom";
import ReservationTable from "../components/ReservationTable";
import RoomTable from "../components/RoomTable";
import api from "../api";

function Home(){

    const [rooms, setRooms] = useState([]);
    const [reservations, setReservations] = useState([]);

    useEffect(() =>{
        loadRooms();
        loadReservations();
    }, []);


    async function loadRooms(){
        try{
            const response = await api.get("/Room");
            setRooms(response.data);
        } catch (error){
            console.log(error);
        }
    }

    async function loadReservations(){
        try{
            const response = await api.get("/Reservation");
            setReservations(response.data);
        } catch (error){
            console.log(error);
        }
    }

    async function deleteReservation(id) {
        try{
            const response = await api.delete(`/Reservation/${id}`);
            loadReservations();
        } catch (error){
            console.log(error);
        }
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