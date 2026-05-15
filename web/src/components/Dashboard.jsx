import React, { useEffect, useState } from "react";
import { STATUS_ENUM, PRIORITY_ENUM, USER_ROLE } from '../assets/enum'
import { useNavigate } from "react-router-dom";
import { apiUrl } from "../assets/apiConfig";

const Dashboard = () => {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const userDetails = JSON.parse(localStorage.getItem("userDetails"));
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("userDetails");
        navigate("/"); // redirect to login
    };
    const handleEdit = (ticketId) => {
        localStorage.setItem("selectedTicketId", ticketId);
       navigate("/ticket-details", { state: { isEdit: true } }); // redirect to TicketDetails
    };
    useEffect(() => {

        const url = USER_ROLE[userDetails.userRoleId] == 'Customer' ?
            `${apiUrl}/TicketInfo/user/${userDetails.userId}` :
            `${apiUrl}/TicketInfo`;
        // Fetch data from API
        fetch(url)
            .then((response) => response.json())
            .then((data) => {
                setRecords(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <p>Loading records...</p>;
    }

    return (

        <div className="dashboard">
            <div className="header-section">
                <h2 style={{ textAlign: "left" }}>Hello {userDetails.userName}</h2>
                <button className="logout-btn" onClick={handleLogout}>
                    <span className="logout-icon">🔒</span> Logout
                </button>
            </div>
            <div className="dashboard-actions">
                <button className="add-btn" onClick={() => navigate('/ticket-details', { state: { isEdit: false } })}>Create Ticket</button>
                <button className="report-btn" onClick={() => navigate('/reports')}>View Reports</button>
            </div>

            <table className="styled-table">
                <thead>
                    <tr>
                        <th>Ticket Id</th>
                        <th>Username</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Priority</th>
                        {/* <th>CreatedBy</th> */}
                        <th>CreatedDate</th>
                        {/* <th>UpdatedBy</th> */}
                        <th>UpdatedDate</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {records.map((record) => (
                        <tr key={record.ticketId}>
                            <td>{record.ticketId}</td>
                         <td>{record.userName}</td>
                            <td>{record.ticketDesc}</td>
                            <td>{STATUS_ENUM[record.ticketStatusId] || 'Unknown'}</td>
                            <td>{PRIORITY_ENUM[record.priorityId] || 'Unknown'}</td>
                            {/* <td>{record.createdUserId}</td> */}
                            <td>{new Date(record.createdOn).toLocaleString()}</td>
                            {/* <td>{record.updatedUserId}</td> */}
                            <td>{new Date(record.updatedOn).toLocaleString()}</td>
                            <td>
                                <span
                                    style={{ cursor: "pointer" }}
                                    onClick={() => handleEdit(record.ticketId)}>
                                    ✏️
                                </span>
                            </td>

                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Dashboard;