import React, { useState } from "react";
import "../styles.css";
import "../App.css";

export default function TicketItem({ ticket, dispatch }) {
  const { id, title, description } = ticket;
  const [isRemoving, setIsRemoving] = useState(false);
  const priorityClass = {
    1: "priority-low",
    2: "priority-medium",
    3: "priority-high",
  };
  const handleDelete = () => {
    setIsRemoving(true);
    setTimeout(() => {
      dispatch({ type: "DELETE_TICKET", payload: { id } });
    }, 320);
  };

  const handleEdit = () => {
    dispatch({ type: "SET_EDITING_TICKET", payload: ticket });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className={`ticket-item ${isRemoving ? "removing" : ""}`}
      role="article"
      aria-labelledby={`ticket-title-${id}`}
      tabIndex={0}
    >
      <div className={`priority-dot ${priorityClass[ticket.priority]}`}></div>
      <h3 id={`ticket-title-${id}`}>{title}</h3>
      <p>{description}</p>
      <div className="ticket-actions">
        <button
          className="button"
          onClick={handleDelete}
          aria-label={`Delete ticket ${title}`}
        >
          Delete
        </button>

        <button
          className="button secondary"
          onClick={handleEdit}
          aria-label={`Edit ticket ${title}`}
        >
          Edit
        </button>
      </div>
    </div>
  );
}
