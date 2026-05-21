import React from "react";
import ServiceList from "./components/ServiceLists";

const HomePage: React.FC = () => {
  return (
    <div className="container">
      <h1>Welcome to the Home Page</h1>
      <p>This is the main landing page of our application.</p>
      <ServiceList />
    </div>
  );
}

export default HomePage;