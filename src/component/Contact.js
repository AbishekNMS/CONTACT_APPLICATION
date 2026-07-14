import React, { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:8080/contacts";

function Contact() {

    const [contacts, setContacts] = useState([]);

    const [contact, setContact] = useState({
        name: "",
        email: "",
        mobile: ""
    });

    const [search, setSearch] = useState("");
    const [searchType, setSearchType] = useState("name");
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        loadContacts();
    }, []);

    const loadContacts = () => {
        axios.get(API)
            .then(res => setContacts(res.data))
            .catch(err => console.log(err));
    };

    const handleChange = (e) => {
        setContact({
            ...contact,
            [e.target.name]: e.target.value
        });
    };

    const saveContact = () => {

        if (editId != null) {

            axios.put(`${API}/${editId}`, contact)
                .then(() => {
                    loadContacts();
                    clearForm();
                });

        } else {

            axios.post(API, contact)
                .then(() => {
                    loadContacts();
                    clearForm();
                });

        }

    };

    const clearForm = () => {

        setContact({
            name: "",
            email: "",
            mobile: ""
        });

        setEditId(null);
    };

    const editContact = (c) => {
        setContact(c);
        setEditId(c.id);
    };

    const deleteById = (id) => {

        axios.delete(`${API}/${id}`)
            .then(() => loadContacts());

    };

    const searchContact = () => {

        if (searchType === "name") {

            axios.get(`${API}/name/${search}`)
                .then(res => setContacts(res.data));

        } else {

            axios.get(`${API}/mobile/${search}`)
                .then(res => {

                    if (res.data)
                        setContacts([res.data]);
                    else
                        setContacts([]);

                });

        }

    };

    const deleteContact = () => {

        if (search === "") {
            alert("Enter Name or Mobile");
            return;
        }

        if (searchType === "name") {

            axios.delete(`${API}/delete/name/${search}`)
                .then(() => {
                    loadContacts();
                    setSearch("");
                });

        } else {

            axios.delete(`${API}/delete/mobile/${search}`)
                .then(() => {
                    loadContacts();
                    setSearch("");
                });

        }

    };

    const updateBySearch = () => {

        if (search === "") {
            alert("Search first");
            return;
        }

        if (searchType === "name") {

            axios.put(`${API}/update/name/${search}`, contact)
                .then(() => {
                    loadContacts();
                    clearForm();
                    setSearch("");
                });

        } else {

            axios.put(`${API}/update/mobile/${search}`, contact)
                .then(() => {
                    loadContacts();
                    clearForm();
                    setSearch("");
                });

        }

    };

    return (

        <div className="container">

            <h2>Contact Management System</h2>

            <div className="form">

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={contact.name}
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={contact.email}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="mobile"
                    placeholder="Mobile"
                    value={contact.mobile}
                    onChange={handleChange}
                />

                <button onClick={saveContact}>
                    {editId ? "Update by ID" : "Save"}
                </button>

            </div>

            <hr />

            <input
                type="text"
                placeholder="Search Name / Mobile"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
            >
                <option value="name">Name</option>
                <option value="mobile">Mobile</option>
            </select>

            <button onClick={searchContact}>Search</button>

            <button onClick={updateBySearch}>
                Update
            </button>

            <button onClick={deleteContact}>
                Delete
            </button>

            <button onClick={loadContacts}>
                View All
            </button>

            <br /><br />

            <table>

                <thead>

                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Actions</th>
                </tr>

                </thead>

                <tbody>

                {

                    contacts.map((c) => (

                        <tr key={c.id}>

                            <td>{c.id}</td>
                            <td>{c.name}</td>
                            <td>{c.email}</td>
                            <td>{c.mobile}</td>

                            <td>

                                <button onClick={() => editContact(c)}>
                                    Edit
                                </button>

                                <button onClick={() => deleteById(c.id)}>
                                    Delete ID
                                </button>

                            </td>

                        </tr>

                    ))

                }

                </tbody>

            </table>

        </div>

    );

}

export default Contact;