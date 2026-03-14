import Profile from "./Profile";

function App(){
  return(
    <div style={{textAlign: "center"}}>
      <h1>React Dynamic Profile Cards</h1>
      <div style={{display: "flex", justifyContent: "center"}}>
        <Profile
          name="Ayush"
          role="React Developer"
          skill="JavaScript"
          location="India"
          image="https://i.pravatar.cc/100?img=1"
        />

        <Profile
          name="Rahul"
          role="UI Designer"
          skill="Figma"
          location="Delhi"
          image="https://i.pravatar.cc/100?img=2"
        />

        <Profile
          name="Ankit"
          role="Backend Developer"
          skill="Node.js"
          location="Mumbai"
          image="https://i.pravatar.cc/100?img=3"
        />
      </div>
    </div>
  )
}

export default App;