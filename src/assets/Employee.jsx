import React, { useState } from "react";

export default function Employee() {
    const employeeData = [
        {
            id: 1,
            name: "Vivek",
            email: "vivek@gmail.com",
            department: "Frontend",
            salary: 45000,
        },
        {
            id: 2,
            name: "Rahul",
            email: "rahul@gmail.com",
            department: "Backend",
            salary: 55000,
        },
        {
            id: 3,
            name: "Aman",
            email: "aman@gmail.com",
            department: "UI/UX",
            salary: 40000,
        },
        {
            id: 4,
            name: "Priya",
            email: "priya@gmail.com",
            department: "HR",
            salary: 35000,
        },
        {
            id: 5,
            name: "Neha",
            email: "neha@gmail.com",
            department: "Testing",
            salary: 30000,
        },
        {
            id: 6,
            name: "Karan",
            email: "karan@gmail.com",
            department: "React Developer",
            salary: 60000,
        },
        {
            id: 7,
            name: "Rohit",
            email: "rohit@gmail.com",
            department: "Node JS",
            salary: 50000,
        },
        {
            id: 8,
            name: "Simran",
            email: "simran@gmail.com",
            department: "Designer",
            salary: 42000,
        },
        {
            id: 9,
            name: "Jone",
            email: "jone@gmail.com",
            department: "Developer",
            salary: 45000,
        },
        {
            id: 10,
            name: "Jessica",
            email: "jessica@gmail.com",
            department: "Frontent",
            salary: 40000,
        },
    ];

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 4;

    const lastIndex = currentPage * itemsPerPage;
    const firstIndex = lastIndex - itemsPerPage;

    const currentEmployees = employeeData.slice(firstIndex, lastIndex);

    const totalPages = Math.ceil(employeeData.length / itemsPerPage);

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.heading}>Employee Table UI</h2>

                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>ID</th>
                            <th style={styles.th}>Name</th>
                            <th style={styles.th}>Email</th>
                            <th style={styles.th}>Department</th>
                            <th style={styles.th}>Salary</th>
                        </tr>
                    </thead>

                    <tbody>
                        {currentEmployees.map((emp) => (
                            <tr key={emp.id}>
                                <td style={styles.td}>{emp.id}</td>
                                <td style={styles.td}>{emp.name}</td>
                                <td style={styles.td}>{emp.email}</td>
                                <td style={styles.td}>{emp.department}</td>
                                <td style={styles.td}>₹ {emp.salary}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div style={styles.pagination}>
                    <button style={styles.btn} disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}>
                        Prev
                    </button>

                    {[...Array(totalPages)].map((_, index) => (
                        <button key={index} onClick={() => setCurrentPage(index + 1)}
                            style={{
                                ...styles.btn,
                                background:
                                    currentPage === index + 1 ? "#2563eb" : "#e5e7eb",
                                color: currentPage === index + 1 ? "#fff" : "#000",
                            }}>
                            {index + 1}
                        </button>
                    ))}

                    <button style={styles.btn} disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(currentPage + 1)}>
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: "100vh",
        background: "#f3f4f6",
        padding: "40px",
        fontFamily: "Arial",
    },

    card: {
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    },

    heading: {
        marginBottom: "20px",
        color: "#111827",
    },

    table: {
        width: "100%",
        borderCollapse: "collapse",
    },

    th: {
        background: "#2563eb",
        color: "#fff",
        padding: "12px",
        textAlign: "left",
    },

    td: {
        padding: "12px",
        borderBottom: "1px solid #e5e7eb",
    },

    pagination: {
        display: "flex",
        justifyContent: "center",
        gap: "10px",
        marginTop: "20px",
    },

    btn: {
        padding: "8px 14px",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
    },
};