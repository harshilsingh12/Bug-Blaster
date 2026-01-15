import React, { useState, useEffect } from "react";

export default function TicketForm({ dispatch, editingTicket }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("1");
  const [errors, setErrors] = useState({ title: "", description: "" });

  useEffect(() => {
    if (editingTicket) {
      setTitle(editingTicket.title);
      setDescription(editingTicket.description);
      setPriority(editingTicket.priority);
    } else {
      clearForm();
    }
  }, [editingTicket]);

  const priorityLabels = {
    1: "Low",
    2: "Medium",
    3: "High",
  };
  const handleCancelEdit = () => {
    dispatch({ type: "CLEAR_EDITING_TICKET" });
    clearForm();
  };
  const clearForm = () => {
    setTitle("");
    setDescription("");
    setPriority("1");
    setErrors({ title: "", description: "" });
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!title || !title.trim()) newErrors.title = "Title is required.";
    if (!description || !description.trim())
      newErrors.description = "Description is required.";

    if (Object.keys(newErrors).length > 0) {
      setErrors({
        title: newErrors.title || "",
        description: newErrors.description || "",
      });
      return;
    }

    const ticketData = {
      id: editingTicket ? editingTicket.id : new Date().toISOString(),
      title: title.trim(),
      description: description.trim(),
      priority,
    };

    dispatch({
      type: editingTicket ? "UPDATE_TICKET" : "ADD_TICKET",
      payload: ticketData,
    });
    clearForm();
  };
  return (
    <form onSubmit={handleSubmit} className="ticket-form">
      <div>
        <label htmlFor="ticketTitle">Title</label>
        <input
          id="ticketTitle"
          name="title"
          aria-required="true"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="form-input"
        />
        {errors.title && <div className="form-error">{errors.title}</div>}
      </div>
      <div>
        <label htmlFor="ticketDescription">Description</label>
        <textarea
          id="ticketDescription"
          name="description"
          aria-required="true"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="form-input"
        />
        {errors.description && (
          <div className="form-error">{errors.description}</div>
        )}
      </div>

      <fieldset className="priority-fieldset">
        <legend>Priority</legend>
        {Object.entries(priorityLabels).map(([value, label]) => (
          <label key={value} className="priority-label">
            <input
              type="radio"
              name="priority-input"
              value={value}
              checked={priority === value}
              onChange={(e) => setPriority(e.target.value)}
            />
            {label}
          </label>
        ))}
      </fieldset>
      <button type="submit" className="button" aria-label="Submit ticket">
        Submit
      </button>
      {editingTicket && (
        <button
          type="button"
          className="button secondary"
          onClick={handleCancelEdit}
          aria-label="Cancel edit"
        >
          Cancel Edit
        </button>
      )}
    </form>
  );
}
