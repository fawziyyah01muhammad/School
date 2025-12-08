import image4 from "../Components/Assets/image4.jpg";
import { Link } from "react-router-dom";
import NavBar from "../Components/NavBar";
import Footer from "../Components/Footer";

function Nursery() {
 return(
  <>
  <NavBar />
  <div className="admission">
           <h1>Nursery Section</h1>
    </div>
  <div className="admission-col">
      <div className="admission-row">
      <h2>Welcome to Nursery Section</h2>
      <p>where learning begins with smiles, creativity, and confidence!</p>
<p>At this stage, we focus on helping children grow emotionally, socially,
   physically, and intellectually through fun-filled, age-appropriate activities.
    Our nursery classrooms are safe, child-friendly, and designed to spark curiosity and early learning.</p>

<h3>What We Offer</h3>
<ol>
<li>Early Learning Skills</li>
<li>Pre-reading and early literacy activities</li>
<li>Number recognition and counting</li>
<li>Shape, colour and object identification</li>
<li>Picture-based learning and storytelling</li>
</ol>
<h3>Play-Based Activities</h3>
<ol>
<li>Arts and craft</li>
<li>Music, rhymes and movement</li>
<li>Hands-on games</li>
<li>Dramatic play and role-based activities</li>
</ol>
<h3>Cognitive Development</h3>
<ol>
<li>Problem-solving toys</li>
<li>Matching, sorting, and sequencing</li>
<li>Pattern recognition</li>
<li>Early science concepts</li>
</ol>
<p>Language & Communication Skills</p>
<ol>
<li>Speak simple sentences confidently</li>
<li>Identify objects by name</li>
<li>Sing rhymes and songs</li>
<li>Improve vocabulary daily</li>
</ol>
<h3>Social & Emotional Growth</h3>
<ol>
<li>Build positive peer relationships</li>
<li>Develop sharing and caring habits</li>
<li>Grow self-confidence and independence</li>
<li>Understand basic classroom routines</li>
</ol>
<h3>Learning Environment</h3>
<ol>
<li>Colourful, interactive learning spaces</li>
<li>Age-appropriate furniture</li>
<li>Safe play areas</li>
<li>Experienced and caring teachers</li>
</ol>
<h3>Our Goals for Nursery Learners</h3>
<ol>
<li>Develop early literacy and numeracy foundations</li>
<li>Show improved communication and motor skills</li>
<li>Demonstrate independence and social awareness</li>
<li>Be fully ready for Pre-Primary learning</li>
</ol>
       <Link className="link" to="/"><button className="btn">Back to Home</button></Link>
      </div>
      <div className="admission-row">
          <img src={image4} />
      </div>
      </div>
      <Footer />
      </>
 )
}


export default Nursery;