// import Profile from "./components/Profile";

import { useState } from "react";
import CourseCard from "./components/CourseCard";

const courseDetails = {
  title: "DSA + Full Stack Development",
  duration: 6,
  isLive: false,
};

function App() {
  const [isEnrolled, setIsEnrolled] = useState(false);
  console.log(isEnrolled);
  return (
    <div>
      <h1>Welcome to my app</h1>
      {/* <Profile /> */}
      <CourseCard
        courseDetails={courseDetails}
        isEnrolled={isEnrolled}
        setIsEnrolled={setIsEnrolled}
      >
        <Badge />
      </CourseCard>
    </div>
  );
}

const Badge = () => {
  return (
    <div
      style={{
        backgroundColor: courseDetails.isLive ? "green" : "red",
        color: "white",
        padding: "5px 8px",
      }}
    >
      {courseDetails.isLive ? "Live Batch" : "Recorded"}
    </div>
  );
};

export default App;
