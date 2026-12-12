const user = {
  name: "Natasha",
  imgUrl: "https://react.dev/images/docs/scientists/yXOvdOSs.jpg",
  imageSize: 120,
};

export default function Profile() {
  return (
    <div>
      <h1>{user.name}</h1>
      <img
        className="avatar"
        src={user.imgUrl}
        alt={"photo of " + user.name}
        style={{ width: user.imageSize, height: user.imageSize }}
      />
    </div>
  );
}
