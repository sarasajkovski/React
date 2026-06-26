import { useNavigate } from "react-router-dom";

function ReservationTable({ reservations, deleteReservation }) {

    const navigate = useNavigate();

    return (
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
                    {reservations.map((reservation) => (
                        <tr key={reservation.id}>
                            <td>{reservation.id}</td>
                            <td>{reservation.roomId}</td>
                            <td>{reservation.fullName}</td>
                            <td>{reservation.reservationDate}</td>
                            <td>
                                <button
                                    onClick={() => navigate(`/edit/${reservation.id}`)}>
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteReservation(reservation.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ReservationTable;
