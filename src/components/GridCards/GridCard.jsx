import "./GridCard.css";

const characters = [
  {
    name: "Tennis",
    image:
      "https://i.pinimg.com/550x/c6/d8/1f/c6d81f74ecfa20fe62292c7c085f57d4.jpg",
    heading: "Tennis Performance Analytics",
    description:
      "Break down match tempo, serve patterns, rally quality, and player progression across ATP, WTA, and academy environments.",
  },
  {
    name: "Soccer",
    image:
      "https://cdn.pixabay.com/photo/2019/06/19/15/22/soccer-4285133_1280.jpg",
    heading: "Football Team Intelligence",
    description:
      "Support tactical review, player comparisons, and training decisions with clearer football reporting workflows.",
  },
  {
    name: "Cricket",
    image:
      "https://www.shutterstock.com/image-illustration/sport-betting-cricket-ball-3d-600nw-2046779966.jpg",
    heading: "Cricket Match Analysis",
    description:
      "Track phases of play, workload, role-specific performance, and development benchmarks across squads and tournaments.",
  },
  {
    name: "NFL",
    image: "https://images6.alphacoders.com/924/924451.jpg",
    heading: "American Football Reporting",
    description:
      "Turn game data into actionable snapshots for staff review, opponent preparation, and player evaluation.",
  },
  {
    name: "MMA",
    image:
      "https://st2.depositphotos.com/5394954/48334/i/450/depositphotos_483340578-stock-photo-mma-fight-close-two-fists.jpg",
    heading: "Combat Sports Review",
    description:
      "Analyze output, patterns, round control, and performance trends with a cleaner decision-support layer.",
  },
  {
    name: "Baseball",
    image:
      "https://w0.peakpx.com/wallpaper/570/12/HD-wallpaper-xander-bogaerts-boston-red-sox-mlb-red-stone-background-dutch-baseball-player-usa-baseball-major-league-baseball.jpg",
    heading: "Baseball Operations Analytics",
    description:
      "Bring player development, match review, and internal reporting together for baseball programs and media teams.",
  },
  {
    name: "Kabbadi",
    image:
      "https://i.pinimg.com/736x/6b/be/0b/6bbe0bab415cf1e51954f9f66dd942cd.jpg",
    heading: "Kabaddi Team Insights",
    description:
      "Support raid analysis, team structure review, and competition reporting with a modern analytics workflow.",
  },
  {
    name: "Volleyball",
    image:
      "https://i.pinimg.com/736x/f5/3e/87/f53e8734daee9cfab97682f0deb0890f.jpg",
    heading: "Volleyball Performance Tracking",
    description:
      "Monitor set patterns, player roles, and season-level development with consistent reporting systems.",
  },
  {
    name: "Snookers",
    image:
      "https://wallpapers.com/images/featured/snooker-vmrcrybeihy19zgv.jpg",
    heading: "Cue Sports Analysis",
    description:
      "Use structured insights for tournament review, player benchmarking, and audience-facing media summaries.",
  },
  {
    name: "Futsal",
    image:
      "https://i.pinimg.com/564x/3e/a7/10/3ea710fbd92e9a22f191e73e69e35965.jpg",
    heading: "Futsal Analytics Workflows",
    description:
      "Capture high-speed match patterns, development markers, and trend reports for fast-moving futsal environments.",
  },
];

const GridCard = () => {
  return (
    <div>
      <section className="grid-card">
        {characters.map((character, index) => (
          <figure key={index} className="grid-card-item">
            <img
              src={character.image}
              alt={character.name}
              className="gird-images"
            />
            <figcaption>
              <div className="content-grid">
                <h3 className="content-grid-heading-part">
                  {character.heading}
                </h3>
                <p className="content-grid-para-part">
                  {character.description}
                </p>
              </div>
              .
            </figcaption>
          </figure>
        ))}
      </section>
    </div>
  );
};

export default GridCard;
