function Profile({ name, role, skill, location, image}){
    return(
        <div style={{border: "1px solid #ccc", borderRadius: "10px", padding: "20px", width: "250px", textAlign: "center", margin: "20px"}}>
            <img src={image} alt="profile" style={{width: "100px", borderRadius: "50%"}} />
            <h2>{name}</h2>
            <p><strong>Role:</strong> {role}</p>
            <p><strong>Skill:</strong> {skill}</p>
            <p><strong>Location:</strong> {location}</p>
        </div>
    )
}

export default Profile;