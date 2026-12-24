import { useState } from "react";

// o = rent paid, f = free, d = rent due
const FLOORS = [
  ["Floor 3", [["301", "ood"], ["302", "of"], ["303", "oo"], ["304", "ooo"]]],
  ["Floor 2", [["201", "oo"], ["202", "ofo"], ["203", "od"], ["204", "oo"]]],
  ["Floor 1", [["101", "ooo"], ["102", "oo"], ["103", "do"], ["104", "of"]]],
];
const TOTAL = FLOORS.flatMap(([, rooms]) => rooms).reduce((sum, [, beds]) => sum + beds.length, 0);

const ANSWERS = {
  f: {
    question: "Which beds are free?",
    summary: `3 of ${TOTAL} beds are free`,
    rows: [["Room 302, bed 2", "₹8,000 a month"], ["Room 202, bed 2", "₹7,000 a month"], ["Room 104, bed 2", "₹8,000 a month"]],
  },
  d: {
    question: "Who owes rent?",
    summary: "3 tenants owe ₹17,000",
    rows: [["Room 301, bed 3", "₹7,000, 4 days late"], ["Room 203, bed 2", "₹2,000 left to pay"], ["Room 103, bed 1", "₹8,000, 9 days late"]],
  },
};
const STATES = { o: "rent paid", f: "free", d: "rent due" };

export default function BuildingDemo() {
  const [shown, setShown] = useState("f");
  const answer = ANSWERS[shown];
  return (
    <div className="building">
      <div className="building-ask" role="group" aria-label="Ask about the sample building">
        {Object.entries(ANSWERS).map(([key, { question }]) => (
          <button key={key} type="button" aria-pressed={shown === key} onClick={() => setShown(key)}>{question}</button>
        ))}
      </div>
      <div className={`building-floors show-${shown}`}>
        {FLOORS.map(([floor, rooms]) => (
          <div className="floor" key={floor}>
            <span className="floor-name">{floor}</span>
            {rooms.map(([room, beds]) => (
              <div className="room" key={room} role="img" aria-label={`Room ${room}: ${[...beds].map((bed, i) => `bed ${i + 1} ${STATES[bed]}`).join(", ")}`}>
                <b>{room}</b>
                <span className="beds">{[...beds].map((bed, i) => <i key={i} className={`bed ${bed}`} />)}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="building-answer" aria-live="polite">
        <strong>{answer.summary}</strong>
        <dl>{answer.rows.map(([place, detail]) => <div key={place}><dt>{place}</dt><dd>{detail}</dd></div>)}</dl>
      </div>
      <p className="building-note">Sample building</p>
    </div>
  );
}
