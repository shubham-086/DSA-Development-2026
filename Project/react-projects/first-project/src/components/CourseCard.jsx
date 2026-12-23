const CourseCard = (props) => {
  return (
    <div className="card">
      <h2>{props.courseDetails.title}</h2>
      <h3>Duration: {props.courseDetails.duration} months</h3>
      {props.children}
      <button onClick={() => props.setIsEnrolled(true)}>
        {props.isEnrolled ? "Enrolled" : "Enroll Now"}
      </button>
    </div>
  );
};

export default CourseCard;
