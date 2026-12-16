const CourseCard = ({ courseDetails, children }) => {
  return (
    <div className="card">
      <h2>{courseDetails.title}</h2>
      <h3>Duration: {courseDetails.duration} months</h3>
      {children}
    </div>
  );
};

export default CourseCard;
