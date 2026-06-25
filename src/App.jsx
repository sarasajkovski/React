import { useEffect, useState } from "react";
import "./App.css";
import AddForm from "./AddForm";
import EditForm from "./EditForm";

function App() {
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
    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);
    const [selectedRoomId, setSelectedRoomId] = useState(null);
    const [selectedReservation, setSelectedReservation] = useState(null);

    useEffect(() => {
        const savedReservations = JSON.parse(localStorage.getItem("reservations")) || [];
        setReservations(savedReservations);
    }, []);

    function openAddForm(roomId) {
        setSelectedRoomId(roomId);
        setShowAddForm(true);
    }

    function openEditForm(reservation) {
        setSelectedReservation(reservation);
        setShowEditForm(true);
    }

    function deleteReservation(id) {
        const updatedReservations = reservations.filter(reservation => reservation.id !== id);

        setReservations(updatedReservations);
        localStorage.setItem(
            "reservations",
            JSON.stringify(updatedReservations)
        );
    }

    function saveReservation(reservation) {
        const updatedReservations = [...reservations, reservation];

        setReservations(updatedReservations);
        localStorage.setItem(
            "reservations",
            JSON.stringify(updatedReservations)
        );
    }

    function updateReservation(updatedReservation) {
        const updatedReservations = reservations.map(reservation => {
            if (reservation.id === updatedReservation.id) {
                return updatedReservation;
            }
            return reservations;
        });

        setReservations(updatedReservations);
        localStorage.setItem(
            "reservations",
            JSON.stringify(updatedReservations)
        );

        setShowEditForm(false);
    }

return (
    <div>
        <h1>Booking</h1> 
        <hr /> 
        <div className="card"> 
            <h2>Rooms</h2> 
            <table> 
                <thead> 
                    <tr> 
                        <th>Name</th> 
                        <th>Capacity</th> 
                        <th>Room Type</th> 
                        <th>Available</th> 
                        <th>Action</th> 
                    </tr> 
                </thead> 
                
                <tbody> 
                    {rooms.map(room => (
                        <tr key={room.id}> 
                            <td>{room.name}</td> 
                            <td>{room.capacity}</td> 
                            <td>{room.roomType}</td> 
                            <td>{room.isAvailable ? "Yes" : "No"}</td> 
                            
                            <td> 
                                <button onClick={() => openAddForm(room.id)} > 
                                    Reserve 
                                </button> 
                            </td> 
                        </tr>
                        ))
                    } 
                </tbody>
            </table> 
        </div> 
        
        <div className="card"> 
            <h2>Reservations</h2> 
            <table> 
                <thead> 
                    <tr> 
                        <th>Id</th> 
                        <th>Room Id</th> 
                        <th>Full Name</th> 
                        <th>Reservation Date</th> 
                        <th>Actions</th> 
                    </tr> 
                </thead> 
                
                <tbody> 
                    {reservations.map(reservation => (
                        <tr key={reservation.id}> 
                            <td>{reservation.id}</td> 
                            <td>{reservation.roomId}</td> 
                            <td>{reservation.fullName}</td> 
                            <td>{reservation.reservationDate}</td> 
                            <td> 
                                <button onClick={() => openEditForm(reservation)}> 
                                    Edit 
                                </button> 
                                
                                <button onClick={() => deleteReservation(reservation.id)} > 
                                    Delete 
                                </button> 
                            </td> 
                        </tr>
                        ))
                    } 
                </tbody> 
            </table> 
        </div> 
        
        {showAddForm && <AddForm roomId={selectedRoomId} saveReservation={saveReservation} closeForm={() => setShowAddForm(false)} />} 
        {showEditForm && <EditForm reservation={selectedReservation} updateReservation={updateReservation} closeForm={() => setShowEditForm(false)} />} 

    </div>
);

}

export default App;

