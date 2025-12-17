import React from "react";

import UserClass from "./UserClass";

class About extends React.Component {
  constructor(props) {
    super(props);
    console.log("Constructor of Parent");
  }
  componentDidMount() {
    console.log("ComponentDidMount of Parent");
  }
  render() {
    console.log("render of Parent");

    return (
      <div>
        <h1>This is about</h1>
        <UserClass name={"Supriya PR"} location={"Bengaluru"} />
        {/* <UserClass name={"Elon Musk"} location={"USA"} /> */}
      </div>
    );
  }
}

export default About;
