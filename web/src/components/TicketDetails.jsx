import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { apiUrl } from '../assets/apiConfig';

function TicketDetails() {  
  const navigate = useNavigate();
  const { state } = useLocation();
  const isEdit = state?.isEdit === true;

  const userDetails = JSON.parse(localStorage.getItem("userDetails"));

  const gotoDashboard = () => {
    navigate("/dashboard"); // redirect to Dashboard
  };

  const handleLogout = () => {
    localStorage.removeItem("userDetails");
    navigate("/"); // redirect to login
  };

  const [ticket, setTicket] = useState({ TicketId: '', TicketDesc: '', TicketStatusId: '', CreatedUserId: '', CreatedOn: '', UpdatedUserId: '', UpdatedOn: '', PriorityId: '' })

  const UpdateTicket = (e) => {
    setTicket({ ...ticket, [e.target.name]: e.target.value })
  }

  const showTicket = () => {

    console.log(

      ticket.TicketDesc,
      ticket.TicketStatusId,
      ticket.PriorityId,
      userDetails.userId,
      new Date().toISOString(),
      new Date().toISOString()
    )

  }

  async function CreateTicket() {
    try {
      const response = await fetch(`${apiUrl}/TicketInfo`, {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ticketDesc: ticket.TicketDesc,
          ticketStatusId: "1",
          priorityId: ticket.PriorityId,
          createdUserId: userDetails.userId,
          createdOn: new Date().toISOString(),
          updatedUserId: userDetails.userId,
          updatedOn: new Date().toISOString()
        })
      })

      const data = await response.json()
      toast.success("Ticket created successfully!", {
        position: "top-right",
        autoClose: 3000
      });
      setTicket({
        TicketId: data.ticketId ?? ticket.TicketId,
        TicketDesc: data.ticketDesc ?? ticket.TicketDesc,
        TicketStatusId: data.ticketStatusId ?? ticket.TicketStatusId,
        CreatedUserId: data.createdUserId ?? ticket.CreatedUserId,
        CreatedOn: data.createdOn ?? ticket.CreatedOn,
        UpdatedUserId: data.updatedUserId ?? ticket.UpdatedUserId,
        UpdatedOn: data.updatedOn ?? ticket.UpdatedOn,
        PriorityId: data.priorityId ?? ticket.PriorityId
      })

      console.log('Saved ticket', data)
      alert('Ticket created successfully');
      gotoDashboard();

    } catch (error) {
      console.error('SaveTicket error', error)
      toast.error("Failed to create ticket", {
        position: "top-right",
        autoClose: 3000
      })
    }


  }

  async function GetTicket(ticketId) {
    if (!ticketId) {
      console.warn('TicketId is required to reload saved ticket data')
      return
    }

    try {
      const response = await fetch(`${apiUrl}/TicketInfo/${ticketId}`, {
        method: 'GET',
        headers: {
          accept: 'application/json',
          'Content-Type': 'application/json'
        }
      })

      const data = await response.json()
      setTicket({
        TicketId: data.ticketId ?? ticketId,
        TicketDesc: data.ticketDesc ?? '',
        TicketStatusId: data.ticketStatusId ?? '',
        PriorityId: data.priorityId ?? '',
        CreatedUserId: data.createdUserId ?? '',
        CreatedOn: data.createdOn ?? '',
        UpdatedUserId: data.updatedUserId ?? '',
        UpdatedOn: data.updatedOn ?? ''
      })
      console.log('Loaded ticket', data)
    } catch (error) {
      console.error('GetTicket error', error)
    }
  }

  async function EditTicket() {
    try {
      const response = await fetch(`${apiUrl}/TicketInfo/${ticket.TicketId}`, {
        method: 'PATCH',
        headers: {
          accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ticketId: ticket.TicketId,
          ticketDesc: ticket.TicketDesc,
          ticketStatusId: ticket.TicketStatusId,
          priorityId: ticket.PriorityId,
          createdUserId: ticket.CreatedUserId,
          updatedUserId: userDetails.userId,
          updatedOn: new Date().toISOString()
        })
      })
      toast.success("Ticket updated successfully!", {
        position: "top-right",
        autoClose: 3000
      });
      alert('Ticket updated successfully');
      gotoDashboard();
    } catch (error) {
      console.error('UpdateTicket error', error)
      toast.error("Failed to update ticket", {
        position: "top-right",
        autoClose: 3000
      })
    }

  }


  const [priorities, setPriorities] = useState([])

  const fetchPriorities = async () => {
    try {
      const response = await fetch(`${apiUrl}/Priority`)
      const data = await response.json()
      setPriorities(data)
    } catch (error) {
      console.error('Error fetching priorities', error)
    }
  }

  const [statuses, setStatuses] = useState([])

  const fetchTicketStatuses = async () => {
    try {
      const response = await fetch(`${apiUrl}/TicketStatus`)
      const data = await response.json()
      setStatuses(data)
    } catch (error) {
      console.error('Error fetching statuses', error)
    }
  }

  useEffect(() => {
    fetchPriorities()
    fetchTicketStatuses()

    if (isEdit) {
      const ticketId = localStorage.getItem('selectedTicketId')
      if (ticketId) {
        GetTicket(ticketId)
      }
    }
  }, [])

  return (

    <div className='dashboard'>
      <div className="header-section">
        <button className="topmenu-btn" onClick={gotoDashboard}> ← Go to Dashboard</button>
        <button className="logout-btn" onClick={handleLogout}>
          <span className="logout-icon">🔒</span> Logout
        </button>
      </div>

      <div className="add-ticket-container">
        <form className="add-ticket-form">
          <h2 className="add-ticket-form-h2"> {isEdit ? "Edit Ticket" : "Add Ticket"} </h2>

          <label htmlFor="TicketDesc" className="add-ticket-label">
            Ticket Description
          </label>
          <input className="add-ticket-input"
            type="text"
            name="TicketDesc"
            placeholder="Ticket Description"
            value={ticket.TicketDesc}
            onChange={UpdateTicket}
          />


          <label htmlFor="TicketStatusId" className="add-ticket-label">
            Ticket Status
          </label>
          <select className="add-ticket-input"
            name="TicketStatusId"
            value={ticket.TicketStatusId}
            disabled={isEdit ? false : true}
            onChange={UpdateTicket}
          >
            {statuses.map(status => (
              <option key={status.ticketStatusId} value={status.ticketStatusId}>{status.ticketStatusDesc}</option>
            ))}
          </select>


          <label htmlFor="PriorityId" className="add-ticket-label">Priority</label>
          <select className="add-ticket-input"
            name="PriorityId"
            value={ticket.PriorityId}
            onChange={UpdateTicket}
          >
            <option value="">Select Priority</option>
            {priorities.map(priority => (
              <option key={priority.priorityId} value={priority.priorityId}>{priority.priorityDesc}</option>
            ))}
          </select>

          {isEdit ?
            <button type="button" className="add-ticket-button"
              onClick={() => { showTicket(); EditTicket(); }}>
              Update Ticket</button>
            :
            <button type="button" className="add-ticket-button"
              onClick={() => { showTicket(); CreateTicket(); }}>
              Add Ticket</button>
          }
        </form>
      </div>
      <ToastContainer />
    </div>
  )

}
export default TicketDetails;