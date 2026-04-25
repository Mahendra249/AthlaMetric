import { useState } from "react";
import ProductCard from "../components/ProductCard/ProductCard";
import "../Style/Products.css";
import {
  solution1,
  solution2,
  solution3,
  solution4,
  solution5,
  solution6,
  solution7,
  solution8,
  solution9,
} from "../assets/index";

const Products = () => {
  const card = [
    {
      id: 1,
      name: "Team Performance Dashboard",
      desc: "Centralize athlete metrics, workload trends, and coaching notes in one clear performance workspace.",
      backgorund: solution1,
      api: "/contact",
      price: "299",
    },
    {
      id: 2,
      name: "Scouting Evaluation Suite",
      desc: "Compare prospects, tag player attributes, and structure recruitment decisions with reusable templates.",
      backgorund: solution2,
      api: "/contact",
      price: "249",
    },
    {
      id: 3,
      name: "Match Analysis Hub",
      desc: "Generate post-match reviews, tactical snapshots, and trend summaries for analysts and coaches.",
      backgorund: solution3,
      api: "/contact",
      price: "349",
    },
    {
      id: 4,
      name: "Athlete Development Tracker",
      desc: "Follow progress across training blocks, attendance, tests, and match-day performance for every player.",
      backgorund: solution4,
      api: "/contact",
      price: "199",
    },
    {
      id: 5,
      name: "Fan Engagement Reporting",
      desc: "Measure content reach, retention, and campaign response across digital sports channels.",
      backgorund: solution5,
      api: "/contact",
      price: "199",
    },
    {
      id: 6,
      name: "Executive Insight Decks",
      desc: "Turn complex performance and business data into polished monthly and quarterly decision decks.",
      backgorund: solution6,
      api: "/contact",
      price: "149",
    },
    {
      id: 7,
      name: "Custom Reporting Portal",
      desc: "A branded reporting layer for coaches, staff, executives, or client-facing sports agencies.",
      price: "499",
      backgorund: solution7,
      api: "/contact",
    },
    {
      id: 8,
      name: "Academy Operations Console",
      desc: "Keep player progression, schedules, attendance, and internal notes aligned across departments.",
      price: "399",
      backgorund: solution8,
      api: "/contact",
    },
    {
      id: 9,
      name: "Media Performance Monitor",
      desc: "Analyze audience behavior across highlights, social campaigns, and sports storytelling formats.",
      price: "179",
      backgorund: solution9,
      api: "/contact",
    },
  ];

  const [showProduct, setShowProduct] = useState(false);

  const toggleProduct = () => {
    setShowProduct(!showProduct);
  };

  return (
    <div className="product-container md:!mt-14 !mt-12 ">
      <div className="product-head">
        <div className="line-div"></div>
        <div className="patterns">
          <svg width="100%" height="100%">
            <defs>
              <pattern
                id="polka-dots"
                x="0"
                y="0"
                width="100"
                height="100"
                patternUnits="userSpaceOnUse"
              >
                <circle fill="#be9ddf" cx="25" cy="25" r="3" />
              </pattern>
            </defs>

            <text
              x="50%"
              y="60%"
              textAnchor="middle"
              fontSize="24px"
              fill="white"
            >
              Our Solutions
            </text>
          </svg>
        </div>
        <div className="line-div"></div>
      </div>

      <div className="info-container">
        <p className="heading typewriter-animation">
          Sports Intelligence Solutions
        </p>
        <p className="Product-description">
          AthlaMetric offers practical analytics products for clubs, academies,
          sports startups, and media teams looking to work faster and decide
          smarter.
        </p>
      </div>

      <div className="allProductcards">
        {card.map((item, index) => (
          <div className="card-container" key={index}>
            <ProductCard
              toggleProduct={toggleProduct}
              id={item.id}
              name={item.name}
              desc={item.desc}
              bgImage={item.backgorund}
              ApiLink={item.api}
              price={item.price}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
