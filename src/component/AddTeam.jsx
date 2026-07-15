import React, { useState } from "react";
import axios from "axios";
import NavBar from "./NavBar";

const AddTeam = () => {
  const [input, changeInput] = useState({
    teamId: "",
    teamName: "",
    teamLeaderName: "",
    leaderEmail: "",
    leaderPhone: "",
    collegeName: "",
    numberOfMembers: "",
    projectTitle: "",
    problemStatementTrack: "",
    technologyStack: "",
    mentorName: "",
    registrationDate: "",
    tableStationNumber: ""
  });

  const inputHandler = (event) => {
    changeInput({
      ...input,
      [event.target.name]: event.target.value,
    });
  };

  const readValues = () => {
    axios
      .post("http://localhost:3000/add-team", input)
      .then((response) => {
        if (response.data.status === "success") {
          alert("Team Registered Successfully");
          changeInput({
            teamId: "",
            teamName: "",
            teamLeaderName: "",
            leaderEmail: "",
            leaderPhone: "",
            collegeName: "",
            numberOfMembers: "",
            projectTitle: "",
            problemStatementTrack: "",
            technologyStack: "",
            mentorName: "",
            registrationDate: "",
            tableStationNumber: ""
          });
        } else {
          alert("Registration Failed");
        }
      })
      .catch((error) => {
        console.log(error);
        alert("Something went wrong");
      });
  };

  return (
    <div>
      <NavBar />

      <div className="container mt-4">
        <div className="row">
          <div className="col col-12">
            <h2 className="text-center mb-4">Hackathon Team Registration</h2>
          </div>

          <div className="col col-md-6">
            <label>Team ID</label>
            <input
              type="text"
              className="form-control"
              name="teamId"
              value={input.teamId}
              onChange={inputHandler}
            />
          </div>

          <div className="col col-md-6">
            <label>Team Name</label>
            <input
              type="text"
              className="form-control"
              name="teamName"
              value={input.teamName}
              onChange={inputHandler}
            />
          </div>

          <div className="col col-md-6 mt-3">
            <label>Team Leader Name</label>
            <input
              type="text"
              className="form-control"
              name="teamLeaderName"
              value={input.teamLeaderName}
              onChange={inputHandler}
            />
          </div>

          <div className="col col-md-6 mt-3">
            <label>Leader Email</label>
            <input
              type="email"
              className="form-control"
              name="leaderEmail"
              value={input.leaderEmail}
              onChange={inputHandler}
            />
          </div>

          <div className="col col-md-6 mt-3">
            <label>Leader Phone</label>
            <input
              type="text"
              className="form-control"
              name="leaderPhone"
              value={input.leaderPhone}
              onChange={inputHandler}
            />
          </div>

          <div className="col col-md-6 mt-3">
            <label>College Name</label>
            <input
              type="text"
              className="form-control"
              name="collegeName"
              value={input.collegeName}
              onChange={inputHandler}
            />
          </div>

          <div className="col col-md-6 mt-3">
            <label>Number of Members</label>
            <input
              type="number"
              className="form-control"
              name="numberOfMembers"
              value={input.numberOfMembers}
              onChange={inputHandler}
            />
          </div>

          <div className="col col-md-6 mt-3">
            <label>Project Title</label>
            <input
              type="text"
              className="form-control"
              name="projectTitle"
              value={input.projectTitle}
              onChange={inputHandler}
            />
          </div>

          <div className="col col-md-6 mt-3">
            <label>Problem Statement Track</label>
            <input
              type="text"
              className="form-control"
              name="problemStatementTrack"
              value={input.problemStatementTrack}
              onChange={inputHandler}
            />
          </div>

          <div className="col col-md-6 mt-3">
            <label>Technology Stack</label>
            <input
              type="text"
              className="form-control"
              name="technologyStack"
              value={input.technologyStack}
              onChange={inputHandler}
            />
          </div>

          <div className="col col-md-6 mt-3">
            <label>Mentor Name</label>
            <input
              type="text"
              className="form-control"
              name="mentorName"
              value={input.mentorName}
              onChange={inputHandler}
            />
          </div>

          <div className="col col-md-6 mt-3">
            <label>Registration Date</label>
            <input
              type="date"
              className="form-control"
              name="registrationDate"
              value={input.registrationDate}
              onChange={inputHandler}
            />
          </div>

          <div className="col col-md-6 mt-3">
            <label>Table / Station Number</label>
            <input
              type="text"
              className="form-control"
              name="tableStationNumber"
              value={input.tableStationNumber}
              onChange={inputHandler}
            />
          </div>

          <div className="col col-12 mt-4 text-center">
            <button className="btn btn-success" onClick={readValues}>
              Register Team
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTeam;