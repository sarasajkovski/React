import { NavLink } from "react-router-dom";

function RoomTable({rooms}){
     
    return ( 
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
                {rooms.map((room) => ( 
                    <tr key={room.id}> 
                        <td>{room.name}</td> 
                        <td>{room.capacity}</td> 
                        <td>{room.roomType}</td> 
                        <td>{room.isAvailable ? "Yes" : "No"}</td> 
                        
                        <td> 
                            <NavLink to={`/add/${room.id}`}>
                                <button>
                                    Reserve
                                </button>
                            </NavLink>
                        </td> 
                    </tr> 
                ))} 
            </tbody> 
        </table> 
    </div> 
    );
}

export default RoomTable;