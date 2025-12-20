const Logout = (navigate) => {
  localStorage.removeItem("user");
  navigate("/");
};

export default Logout;
