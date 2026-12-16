// import Profile from "./components/Profile";

import CourseCard from "./components/CourseCard";

const courseDetails = {
  title: "DSA + Full Stack Development",
  duration: 6,
  isLive: false,
};
function App() {
  return (
    <div>
      <h1>Welcome to my app</h1>
      {/* <Profile /> */}
      <CourseCard courseDetails={courseDetails}>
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
