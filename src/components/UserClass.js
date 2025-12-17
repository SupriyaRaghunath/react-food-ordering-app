import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <div className="user-card">
        <h2>Name: {this.props.name}</h2>
        <h2>Location: Bangalore</h2>
        <h2>Contact: supriya.raghunath96@gmail.com</h2>
      </div>
    );
  }
}
export default UserClass;
