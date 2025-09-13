import React, { useState } from "react";
import ConfirmationDialog from "./ConfirmationDialog";

function DeleteButton() {
  const [showDialog, setShowDialog] = useState(false);

  const handleDelete = () => {
    alert("✅ Item Deleted!");
    setShowDialog(false);
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <button
        onClick={() => setShowDialog(true)}
        style={{
          padding: "10px 20px",
          backgroundColor: "red",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Delete Item
      </button>

      {showDialog && (
        <ConfirmationDialog
          message="Are you sure you want to delete this item?"
          onConfirm={handleDelete}
          onCancel={() => setShowDialog(false)}
        />
      )}
    </div>
  );
}

export default DeleteButton;
