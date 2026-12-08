import { ArrowUpRight, Clock3, MapPin, TicketCheck } from "lucide-react";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function MatchCard({ match, isBooked, onBook }) {
  return (
    <article className={`match-card${isBooked ? " match-card-booked" : ""}`}>
      <div className="match-card-top">
        <div className="match-label">
          <span className="live-dot" />
          IPL SHOWDOWN
        </div>
        <span className="match-date">{match.date}</span>
      </div>

      <div className="teams">
        <div className="team">
          <img className="team-logo" src={match.team1Logo} alt={`${match.team1} logo`} />
          <span className="team-name">{match.team1}</span>
        </div>
        <span className="versus">VS</span>
        <div className="team">
          <img className="team-logo" src={match.team2Logo} alt={`${match.team2} logo`} />
          <span className="team-name">{match.team2}</span>
        </div>
      </div>

      <div className="match-details">
        <span>
          <Clock3 size={15} aria-hidden="true" />
          {match.time}
        </span>
        <span className="venue">
          <MapPin size={15} aria-hidden="true" />
          {match.venue}
        </span>
      </div>

      <div className="match-card-bottom">
        <div className="match-price">
          <span>Tickets from</span>
          <strong>{inr.format(match.price)}</strong>
        </div>
        <button
          className={`book-button${isBooked ? " booked" : ""}`}
          type="button"
          onClick={() => onBook(match.id)}
          aria-pressed={isBooked}
        >
          {isBooked ? (
            <>
              Booked <TicketCheck size={16} aria-hidden="true" />
            </>
          ) : (
            <>
              Book Ticket <ArrowUpRight size={16} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </article>
  );
}
