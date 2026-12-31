import { useState } from "react";

export const TeamInviteForm = () => {
  const [formData, setFormData] = useState({
    teamName: "",
    message: "",
    members: [
      { id: 1, email: "", role: "editor" },
      { id: 2, email: "", role: "editor" },
    ],
  });

  const handleFieldChange = (fieldName: string, e) => {
    setFormData((prev) => ({ ...prev, [fieldName]: e.target.value }));
  };

	const handleMemberEmailChange = (id, e) => {
		setFormData(
			prev => ({
				...prev, members[id]: e.target.value;
			})
		)
	}

  return (
    <div>
      <form>
        <input
          type="text"
          value={formData.teamName}
          onChange={(e) => handleFieldChange("teamName", e)}
        />
        <input
          type="text"
          value={formData.message}
          onChange={(e) => {
            handleFieldChange("message", e);
          }}
        />
      </form>
      <p>Имя команды: {formData.teamName}</p>
      <textarea
        value={formData.message}
        onChange={(e) => handleFieldChange("message", e)}
        maxLength={200}
      />
      <p>Длина: {formData.message.length}/200</p>
      {formData.members.map((member) => (
        <li key={member.id}>
          Почта: {<input type={"email"} value={member.email} />}
        </li>
      ))}
    </div>
  );
};
