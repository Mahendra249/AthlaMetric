import "./ParallelElements.css";
const ParallelElements = () => {
  return (
    <div data-parallax="container">
      <header data-parallax="group">
        {/* <div
          className="title"
          data-parallax="layer"
          data-parallax-speed="front"
        >
          <p>Turnkey </p>
          <span>Casino X Gaming</span>
          <p>Powering Next-Gen Casino & Sportsbook Experiences</p>
        </div> */}
        {/* <div
          data-parallax="layer"
          data-parallax-speed="slowest"
          data-image="captain-america"
        ></div> */}
      </header>

      <section className="preamble " data-parallax="none">
        <div className="content">
          <h2 className="animated-text">
            <span className="animated-name-head">
              Turnkey<i>X</i>Gaming -
            </span>{" "}
            Elevate Your Casino & Sportsbook Platform
          </h2>
          <p>
            <strong>TurnkeyXGaming</strong> delivers an all-in-one API solution
            for online casinos, sportsbooks, and gaming platforms.
          </p>
          <p>
            Whether you need real-time betting, live casino solutions,
            TurnkeyXGaming provides innovative software services to maximize
            engagement and revenue.
          </p>
          <button className="cta-button">Explore Our Services</button>
          {/* <a href="/services" className="cta-button">
            Explore Our Services
          </a> */}
        </div>
        <img
          src="https://cdn.pixabay.com/photo/2022/03/26/19/16/cards-7093511_1280.png"
          alt="TurnkeyX Gaming"
          className="preamble-image"
        />
      </section>

      {/* <section className="parallax" data-parallax="group">
        <div data-parallax="layer" data-parallax-speed="base">
          <p>
            <strong>Parallax</strong> (from Ancient Greek <i lang="el">παράλλαξις</i> (parallaxis)
            'alternation') is a displacement or difference in the apparent position of an object
            viewed along two different lines of sight, and is measured by the angle or semi-angle
            of inclination between those two lines. Due to foreshortening, nearby objects show a
            larger parallax than farther objects when observed from different positions, so
            parallax can be used to determine distances.
          </p>
        </div>
        <div className="stars" data-parallax="layer" data-parallax-speed="slow"></div>
        <div className="deep-stars" data-parallax="layer" data-parallax-speed="slowest"></div>
      </section> */}

      {/* <section className="plot" data-parallax="group">
        <div className="plot--content" data-parallax="layer" data-parallax-speed="base">
          <h2>Synopsis</h2>
          <p>
            The Avengers and their allies must be willing to sacrifice all in an attempt to defeat
            the powerful Thanos before his blitz of devastation and ruin puts an end to the
            universe.
          </p>
        </div>
      </section> */}

      <footer data-parallax="none">
        <img
          src="https://cdn.pixabay.com/photo/2019/11/17/21/27/chips-4633492_1280.jpg"
          alt=""
          className="footer-back"
        />
        <h3 class="animated-heading">
          All Types <small>Casino Solutions</small>
        </h3>
      </footer>

      {/* <aside className="todo" data-parallax="none">
        <small>
          <strong>TODO</strong>: figure out a work-around for{" "}
          <code>overflow:hidden</code> as it breaks the parallax on iOS{" "}
          <span role="presentation">☹️</span> and (time permitting) create a
          more robust CSS library.
        </small>
      </aside> */}
    </div>
  );
};

export default ParallelElements;
