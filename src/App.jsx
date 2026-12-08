import { useState } from "react";
import { ArrowRight, CalendarDays, ShieldCheck, Ticket } from "lucide-react";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import MatchCard from "./components/MatchCard.jsx";
import Navbar from "./components/Navbar.jsx";
import { matches } from "./data/matches.js";
import "./App.css";

export default function App() {
  const [matchesVisible, setMatchesVisible] = useState(true);
  const [bookedMatchIds, setBookedMatchIds] = useState([]);
  const bookedMatches = matches.filter((match) => bookedMatchIds.includes(match.id));

  function toggleBooking(matchId) {
    setBookedMatchIds((current) =>
      current.includes(matchId)
        ? current.filter((id) => id !== matchId)
        : [...current, matchId],
    );
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />

        <section className="matches-section page-shell" id="matches">
          <div className="section-heading">
            <div>
              <div className="eyebrow section-eyebrow">
                <span className="eyebrow-line" />
                YOUR FRONT-ROW MOMENT
              </div>
              <h2>Upcoming <span>matches</span></h2>
              <p>Find your team, choose your seat, and feel every delivery.</p>
            </div>
            <button
              className="toggle-matches"
              type="button"
              aria-expanded={matchesVisible}
              aria-controls="match-list"
              onClick={() => setMatchesVisible((visible) => !visible)}
            >
              {matchesVisible ? "Hide Matches" : "Show Matches"}
              <ArrowRight className={matchesVisible ? "" : "toggle-arrow-hidden"} size={16} />
            </button>
          </div>

          <div className="listings-note">
            <CalendarDays size={14} aria-hidden="true" />
            Illustrative demo listings only — dates and fixtures are not official.
          </div>

          {matchesVisible && (
            <div className="match-grid" id="match-list">
              {matches.map((match, index) => (
                <div className="match-card-wrap" key={match.id} style={{ "--card-index": index }}>
                  <MatchCard
                    match={match}
                    isBooked={bookedMatchIds.includes(match.id)}
                    onBook={toggleBooking}
                  />
                </div>
              ))}
            </div>
          )}

          <section className="bookings-section" id="bookings" aria-live="polite">
            <div className="bookings-icon">
              {bookedMatches.length > 0 ? (
                <ShieldCheck size={20} aria-hidden="true" />
              ) : (
                <Ticket size={20} aria-hidden="true" />
              )}
            </div>
            <div className="bookings-copy">
              <span className="bookings-kicker">YOUR MATCHDAY, YOUR WAY</span>
              <h3>{bookedMatches.length > 0 ? "You’re on the list." : "Your bookings"}</h3>
              <p>
                {bookedMatches.length > 0
                  ? `${bookedMatches.length} ${bookedMatches.length === 1 ? "match is" : "matches are"} saved for your matchday.`
                  : "Tickets you book will show up here."}
              </p>
              {bookedMatches.length > 0 && (
                <ul className="booked-match-list">
                  {bookedMatches.map((match) => (
                    <li key={match.id}>
                      {match.team1} <span>vs</span> {match.team2} <span>· {match.date}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <a className="bookings-link" href="#matches">
              {bookedMatches.length > 0 ? "View matches" : "Find a match"}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </section>
        </section>
      </main>
      <Footer />
    </>
  );
}
