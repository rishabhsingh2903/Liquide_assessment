function Profile() {
  const phone =
    typeof window !== "undefined" ? localStorage.getItem("userPhone") : "";
  const hasToken =
    typeof window !== "undefined" ? !!localStorage.getItem("authToken") : false;

  return (
    <div className="dashboard-main" style={{ padding: 24 }}>
      <h1>Profile</h1>
      <p>Phone: {phone || "Not available"}</p>
      <p>Token: {hasToken ? "Present" : "Missing"}</p>
    </div>
  );
}

export default Profile;
