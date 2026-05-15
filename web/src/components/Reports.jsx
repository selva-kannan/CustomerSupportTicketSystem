import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { STATUS_ENUM, PRIORITY_ENUM, USER_ROLE } from '../assets/enum';
import { apiUrl } from "../assets/apiConfig";

const Reports = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [createdBy, setCreatedBy] = useState('');
  const [updatedBy, setUpdatedBy] = useState('');
  const [priority, setPriority] = useState('');
  const [status, setStatus] = useState('');
  const navigate = useNavigate();
  const userDetails = JSON.parse(localStorage.getItem('userDetails'));


  const handleLogout = () => {
    localStorage.removeItem("userDetails");
    navigate("/"); // redirect to login
  };

  useEffect(() => {
    const url = USER_ROLE[userDetails.userRoleId] === 'Customer'
      ? `${apiUrl}/TicketInfo/user/${userDetails.userId}`
      : `${apiUrl}/TicketInfo`;

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        setRecords(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching reports:', error);
        setLoading(false);
      });
  }, [userDetails.userRoleId, userDetails.userId]);

  const createdByOptions = useMemo(() => {
    return Array.from(new Set(records.map((record) => record.createdUserId))).filter(Boolean);
  }, [records]);

  const updatedByOptions = useMemo(() => {
    return Array.from(new Set(records.map((record) => record.updatedUserId))).filter(Boolean);
  }, [records]);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesCreated = createdBy ? record.createdUserId.toString() === createdBy : true;
      const matchesUpdated = updatedBy ? record.updatedUserId.toString() === updatedBy : true;
      const matchesPriority = priority ? record.priorityId.toString() === priority : true;
      const matchesStatus = status ? record.ticketStatusId.toString() === status : true;
      return matchesCreated && matchesUpdated && matchesPriority && matchesStatus;
    });
  }, [records, createdBy, updatedBy, priority, status]);

  const handleReset = () => {
    setCreatedBy('');
    setUpdatedBy('');
    setPriority('');
    setStatus('');
  };

  if (loading) {
    return <p>Loading reports...</p>;
  }

  return (
    <div className="dashboard">
      <div className="header-section">
        {/* <h2 style={{ textAlign: 'left' }}>Ticket Reports</h2> */}
        <button className="topmenu-btn" onClick={() => navigate('/dashboard')}> ← Go to Dashboard</button>
        <button className="logout-btn" onClick={handleLogout}>
          <span className="logout-icon">🔒</span> Logout
        </button>
      </div>

      <div className="filter-panel">
        {/* <div className="filter-row"> */}
          <label className='report-label'>
            Created By
            <select className='report-input' value={createdBy} onChange={(e) => setCreatedBy(e.target.value)}>
              <option value="">All</option>
              {createdByOptions.map((id) => (
                <option key={id} value={id}>{`User ${id}`}</option>
              ))}
            </select>
          </label>

          <label className='report-label'>
            Updated By
            <select className='report-input' value={updatedBy} onChange={(e) => setUpdatedBy(e.target.value)}>
              <option value="">All</option>
              {updatedByOptions.map((id) => (
                <option key={id} value={id}>{`User ${id}`}</option>
              ))}
            </select>
          </label>

          <label className='report-label'>
            Priority
            <select className='report-input' value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="">All</option>
              {Object.entries(PRIORITY_ENUM).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </label>

          <label className='report-label'>
            Ticket Status
            <select className='report-input' value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All</option>
              {Object.entries(STATUS_ENUM).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </label>
        {/* </div> */}

      </div>
        <button type='button' className="add-btn" onClick={handleReset}>Reset Filters</button>

      <table className="styled-table">
        <thead>
          <tr>
            <th>Ticket Id</th>
            {/* <th>Username</th> */}
            <th>Description</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Created By</th>
            <th>Updated By</th>
            <th>Created Date</th>
            <th>Updated Date</th>
          </tr>
        </thead>
        <tbody>
          {filteredRecords.map((record) => (
            <tr key={record.ticketId}>
              <td>{record.ticketId}</td>
              {/* <td>{record.userName}</td> */}
              <td>{record.ticketDesc}</td>
              <td>{STATUS_ENUM[record.ticketStatusId] || 'Unknown'}</td>
              <td>{PRIORITY_ENUM[record.priorityId] || 'Unknown'}</td>
              <td>{record.createdUserName || 'N/A'}</td>
              <td>{record.updatedUserName || 'N/A'}</td>
              <td>{new Date(record.createdOn).toLocaleString()}</td>
              <td>{new Date(record.updatedOn).toLocaleString()}</td>
            </tr>
          ))}
          {filteredRecords.length === 0 && (
            <tr>
              <td colSpan="8" style={{ textAlign: 'center' }}>
                No records match the selected filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Reports;
