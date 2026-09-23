import React, { useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Sujit Karmakar",
      employeeId: "EMP2422",
      department: "HR",
      gender: "Male",
      phone: "8100074259",
      localAddress: "Kolkata, West Bengal",
      permanentAddress: "Rajarhat, West Bengal",
    },
    {
      id: 2,
      name: "Rohan De",
      employeeId: "EMP2377",
      department: "IT",
      gender: "Male",
      phone: "9876543211",
      localAddress: "Kolkata, West Bengal",
      permanentAddress: "Bardhaman, West Bengal",
    },
  ]);

  const emptyForm = {
    name: "",
    employeeId: "",
    department: "",
    gender: "",
    phone: "",
    localAddress: "",
    permanentAddress: "",
  };

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.employeeId || !form.department) {
      alert("Please fill all required fields.");
      return;
    }

    if (editingId) {
      setEmployees(
        employees.map((employee) =>
          employee.id === editingId
            ? { ...employee, ...form }
            : employee
        )
      );

      setEditingId(null);
    } else {
      const newEmployee = {
        id: Date.now(),
        ...form,
      };

      setEmployees([...employees, newEmployee]);
    }

    setForm(emptyForm);
  };

  const handleEdit = (employee) => {
    setForm({
      name: employee.name,
      employeeId: employee.employeeId,
      department: employee.department,
      gender: employee.gender,
      phone: employee.phone,
      localAddress: employee.localAddress,
      permanentAddress: employee.permanentAddress,
    });

    setEditingId(employee.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees(employees.filter((employee) => employee.id !== id));
    }
  };

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.employeeId.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      department === "All" || employee.department === department;

    return matchesSearch && matchesDepartment;
  });

  const departments = [
    ...new Set(employees.map((employee) => employee.department)),
  ];

  return (
    <div className="container">
      <h1>Employee Directory</h1>

      {/* Employee Form */}
      <div className="form-card">
        <h2>{editingId ? "Edit Employee" : "Add Employee"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              type="text"
              name="name"
              placeholder="Employee Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="employeeId"
              placeholder="Employee ID"
              value={form.employeeId}
              onChange={handleChange}
              required
            />

            <select
              name="department"
              value={form.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              <option value="IT">IT</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
              <option value="Marketing">Marketing</option>
              <option value="Production">Production</option>
            </select>

            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
            />

            <input
              type="text"
              name="localAddress"
              placeholder="Local Address"
              value={form.localAddress}
              onChange={handleChange}
            />

            <input
              type="text"
              name="permanentAddress"
              placeholder="Permanent Address"
              value={form.permanentAddress}
              onChange={handleChange}
            />
          </div>

          <button type="submit">
            {editingId ? "Update Employee" : "Add Employee"}
          </button>

          {editingId && (
            <button
              type="button"
              className="cancel"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* Search and Filter */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search by name or employee ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="All">All Departments</option>

          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      {/* Employee Count */}
      <div className="count">
        Total Employees: <strong>{filteredEmployees.length}</strong>
      </div>

      {/* Employee List */}
      {filteredEmployees.length === 0 ? (
        <p className="no-data">No employees found.</p>
      ) : (
        <div className="employee-grid">
          {filteredEmployees.map((employee) => (
            <div className="employee-card" key={employee.id}>
              <h2>{employee.name}</h2>

              <p>
                <strong>Employee ID:</strong> {employee.employeeId}
              </p>

              <p>
                <strong>Department:</strong> {employee.department}
              </p>

              <p>
                <strong>Gender:</strong> {employee.gender}
              </p>

              <p>
                <strong>Phone:</strong> {employee.phone}
              </p>

              <p>
                <strong>Local Address:</strong>{" "}
                {employee.localAddress}
              </p>

              <p>
                <strong>Permanent Address:</strong>{" "}
                {employee.permanentAddress}
              </p>

              <div className="actions">
                <button
                  className="edit"
                  onClick={() => handleEdit(employee)}
                >
                  Edit
                </button>

                <button
                  className="delete"
                  onClick={() => handleDelete(employee.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;