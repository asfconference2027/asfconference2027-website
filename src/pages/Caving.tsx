import "../App.css";
import "./Caving.css";
import heroImage from "../assets/hero-karst.jpg";
import macropaedesAbseil from "../assets/macropaedes-abseil.jpg";
import castleCave from "../assets/castle-cave.jpg";
import blindsideCave from "../assets/blindside-cave.jpg";
import keefsCavern from "../assets/keefs-cavern.jpg";
import macropaedesSwim from "../assets/macropaedes-swim.jpg";
import fernCave from "../assets/fern-cave.jpg";
import markhamCave from "../assets/markham-cave.jpg";
import wnsGuidelines from "../assets/WNS_Response_Guidelines.pdf";

const GALLERY_PAIRS: { image: string; caption: string }[][] = [
  [
    { image: castleCave, caption: "Abseiling into Castle Cave. Photo: Philip Morgan" },
    { image: blindsideCave, caption: "Blindside Cave. Photo: Philip Morgan" },
  ],
  [
    { image: keefsCavern, caption: "Keef's Cavern. Photo: Louise Forster" },
    { image: macropaedesSwim, caption: "Swimming in Macropaedes Cave. Photo: Katrina Lo Surdo" },
  ],
  [
    { image: fernCave, caption: "Fern Cave. Photo: Alex Brueckner" },
    { image: markhamCave, caption: "Tree in daylight in Markham Cave. Photo: Jan Pope" },
  ],
];

function Caving() {
  return (
    <>
      <section
        className="hero hero-small"
        aria-labelledby="page-title"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <h1 id="page-title">Caving</h1>
      </section>

      <main>
        <section className="caving-section">
          <p className="caving-intro">
            The full list of caving trips is still to come, but you can expect a packed lineup
            of pre-, post-, and during-conference caving opportunities. Chillagoe has something
            for nearly every type of caver - from relaxed walk-throughs and sporty squeezes and
            climbs to full-on vertical challenges. You'll encounter fascinating fauna, stunning
            formations, and plenty of chances to explore and photograph this unique karst
            landscape. Check out the photos below for a glimpse of what's in store!
          </p>

          <figure className="caving-photo caving-photo--full">
            <img src={macropaedesAbseil} alt="" />
            <figcaption>Abseiling into Macropaedes Cave. Photo: Katrina Lo Surdo</figcaption>
          </figure>

          {GALLERY_PAIRS.map((pair, i) => (
            <div className="caving-gallery-row" key={i}>
              {pair.map((item) => (
                <figure className="caving-photo" key={item.caption}>
                  <img src={item.image} alt="" />
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          ))}

          <div className="caving-wns">
            <h2>White-nose syndrome and decontamination</h2>
            <p>
              White-nose syndrome (WNS) is a disease of hibernating bats caused by the fungus{" "}
              <em>Pseudogymnoascus destructans</em>. It has killed millions of bats in North
              America since 2006, and the fungus is also found in more than 25 countries across
              Europe and Asia. It has not been detected in Australia, but many Australian
              cave-dwelling bats are thought to be at risk. The fungus is spread between caves on
              contaminated clothing, footwear and caving gear, so cavers arriving from overseas
              are the most likely way it could reach Australia. The spores can survive for weeks
              even in warm conditions. WNS poses no known risk to human health.
            </p>
            <p>
              <strong>
                All cavers must decontaminate their clothing and gear before using it at the
                conference.
              </strong>{" "}
              This is especially important if you have caved overseas, particularly in North
              America, Europe or Asia. Please follow this protocol:
            </p>
            <ul className="caving-wns-list">
              <li>
                Where possible, bring gear that has never been used in caves overseas.
              </li>
              <li>Clean everything thoroughly first to remove all dirt, mud and debris.</li>
              <li>
                Submerge cleaned items in hot water kept at <strong>55°C or above</strong> for at
                least <strong>5 continuous minutes</strong>.
              </li>
              <li>
                Treat gear that can't be submerged with a suitable disinfectant, such as 50 to
                70% isopropyl alcohol, bleach (8.25% sodium hypochlorite), Virkon S, or wipes
                containing 70% isopropyl alcohol or quaternary ammonium compounds. Check that
                the product won't damage your gear, especially ropes and harnesses.
              </li>
            </ul>
            <p>
              For more detail, see the{" "}
              <a href={wnsGuidelines} target="_blank" rel="noreferrer">
                Wildlife Health Australia White-nose Syndrome Response Guidelines (PDF)
              </a>{" "}
              and the{" "}
              <a
                href="https://www.whitenosesyndrome.org/_files/ugd/18444a_809d5f1c71f6483cb771de0728cab6cb.pdf"
                target="_blank"
                rel="noreferrer"
              >
                US National White-Nose Syndrome Decontamination Protocol
              </a>
              .
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

export default Caving;
