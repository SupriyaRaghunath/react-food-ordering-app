import { useEffect, useState } from "react";

const User = ({ name }) => {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(2);

  useEffect(() => {
    let timer = setInterval(() => {
      console.log("Namaste React");
    }, 1000);

    return clearInterval(timer);
  }, []);

  return (
    <div className="user-card">
      <h2>count: {count}</h2>
      <h2>count2: {count2}</h2>

      <h2>{name}</h2>
      <h2>Location: Dehradun</h2>
      <h2>Contact: akshaysaini@gmail.com</h2>
    </div>
  );
};

export default User;
