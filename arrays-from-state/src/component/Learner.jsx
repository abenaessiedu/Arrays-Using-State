export default function Learner({ name, bio, scores }) {

  return (
    <div key = {name}>
        <h1>Learner:</h1>
      <p>{name}</p>
      <p>{bio}</p>
      <Score scores = {scores} ></Score>
      

      <hr></hr>
    </div>
  );
}


function Score({scores}){

    const s = scores.map((s) => {
      return (
        <div key={s.score}>
          <p>Date: {s.date}</p>
          <p>Score: {s.score}</p>
        </div>
      );
    });

  return (

    <div>
        {s}
    </div>
  );
}