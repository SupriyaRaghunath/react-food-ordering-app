import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    console.log("Constructor of", this.props.name);

    this.state = {
      count: 0,
      userInfo: {
        name: "Dummy",
        location: "default",
      },
    };
  }

  async componentDidMount() {
    console.log("ComponentDidMount of", this.props.name);
    const data = await fetch("https://api.github.com/users/supriyaraghunath");
    const json = await data.json();

    this.timer = setInterval(() => {
      console.log("Namaste React");
    }, 1000);

    this.setState({
      userInfo: json,
    });
  }

  componentDidUpdate() {
    console.log("Component did update");
  }

  componentWillUnmount() {
    console.log("Component will unmount");
    clearInterval(this.timer);
  }

  render() {
    let onClick = (e) => {
      this.setState((prevState) => ({ count: prevState.count + 1 }));
    };
    console.log("Render of", this.props.name);
    // console.log(this.state.userInfo);
    let { name, location, avatar_url } = this.state.userInfo;

    return (
      <div className="user-card">
        <h2>count: {this.state.count}</h2>
        <button onClick={onClick}>INCREMENT</button>
        <img src={avatar_url} />
        <h2>Name: {name}</h2>
        <h2>Location: {location}</h2>
        <h2>Contact: supriya.raghunath96@gmail.com</h2>
      </div>
    );
  }
}
export default UserClass;
