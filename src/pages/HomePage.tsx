import HeroCabinWindow from "@/components/sections/hero/HeroCabinWindow";
import FeaturesJetFlyby from "@/components/sections/features/FeaturesJetFlyby";
import FeaturesLiquidGlassCarousel from "@/components/sections/features/FeaturesLiquidGlassCarousel";
import AboutScrollLitStats from "@/components/sections/about/AboutScrollLitStats";
import FeaturesPlanWipe from "@/components/sections/features/FeaturesPlanWipe";
import ProductFleetBentoCards from "@/components/sections/product/ProductFleetBentoCards";
import StatementVideoDepthStats from "@/components/sections/statement/StatementVideoDepthStats";
import FeaturesSupportPhotoCards from "@/components/sections/features/FeaturesSupportPhotoCards";
import ContactOvalSkyForm from "@/components/sections/contact/ContactOvalSkyForm";
import LoaderGradientMaskWipe from "@/components/loaders/LoaderGradientMaskWipe";
import FlightChartBackdrop from "@/components/kit/FlightChartBackdrop";
import SkyIntro from "@/components/kit/SkyIntro";

export default function HomePage() {
  return (
    <>
      <LoaderGradientMaskWipe
        brand="SUBCO"
        tagline="VALORISATION D'IMMEUBLES LOCATIFS"
      />

      <SkyIntro
        skySrc="https://storage.googleapis.com/webild/default/templates/private-jets/sky.jpg"
        cloudsSrc="https://storage.googleapis.com/webild/default/templates/private-jets/clouds.webp"
      >

        <div id="hero" data-webild-section="HeroCabinWindow" data-webild-section-id="HeroCabinWindow-1" data-section="hero">
          <HeroCabinWindow
            title="plus de valeur"
            titleEnd="IMMEUBLE PAR IMMEUBLE"
            subtitle="VALORISATION D'IMMEUBLES LOCATIFS"
            description="On analyse votre immeuble, on va chercher les subventions éco-énergétiques et les points SCHL, puis on coordonne les travaux. Vous, vous voyez la valeur de votre bâtiment monter."
            scrollLabel="DÉFILER"
            scrollNote="POUR DÉCOUVRIR LA DÉMARCHE"
            imageSrc="https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797136054463-rnl7h5ei.png"
            imageAlt="Private jet cabin with an oval window"
            shadeSrc="https://storage.googleapis.com/webild/default/templates/private-jets/shade.webp"
          />
        </div>

        <div id="flight" data-webild-section="FeaturesJetFlyby" data-webild-section-id="FeaturesJetFlyby-1" data-section="features">
          <FeaturesJetFlyby
            sloganLine1="UNE RELATION"
            sloganLine2="QUI RAPPORTE."
          />
        </div>

        <div id="carousel" data-webild-section="FeaturesLiquidGlassCarousel" data-webild-section-id="FeaturesLiquidGlassCarousel-1" data-section="features">
          <FeaturesLiquidGlassCarousel />
        </div>

        <div id="about" data-webild-section="AboutScrollLitStats" data-webild-section-id="AboutScrollLitStats-1" data-section="about">
          <AboutScrollLitStats
            label="À propos de Subco"
            description="SUBCO, UNE DIVISION DE MAPLESTONE, BÂTIT DES RELATIONS À LONG TERME AVEC LES PROPRIÉTAIRES DE MULTILOGEMENTS EN FAISANT MONTER LA VALEUR DE LEURS IMMEUBLES."
            stats={[
              {
                value: "4",
                label: "Stratégies pour faire monter la valeur"
              },
              {
                value: "07",
                label: "Partenaires qui nous font confiance"
              },
              {
                value: "10 À 250",
                unit: "portes",
                label: "Les immeubles qu'on accompagne"
              }
            ]}
            primaryButton={{
              text: "Découvrir notre démarche",
              href: "#fleet"
            }}
          />
        </div>

      </SkyIntro>

      <FlightChartBackdrop

      />

      <div id="cabin" data-webild-section="FeaturesPlanWipe" data-webild-section-id="FeaturesPlanWipe-1" data-section="features" data-bg="--sky-1,--sky-3,--background,--background" data-bg-edge="hard" data-nav-tone="light">
        <FeaturesPlanWipe
          titleStart="CHAQUE PORTE"
          titleEnd="COMPTE"
          subtitle="On optimise l'immeuble au complet, logement par logement"
          brand="Subco"
          model="La démarche"
          specBrand="Logement type"
          specModel="4½"
          description="On part de votre immeuble tel qu'il est aujourd'hui. On analyse chaque logement, on trouve où se cache la valeur, puis on met en place les stratégies pour aller la chercher."
          specs={[
            {
              label: "Chauffage",
              value: "Haute efficacité"
            },
            {
              label: "Climatisation",
              value: "Incluse"
            },
            {
              label: "Consommation",
              value: "À la baisse"
            },
            {
              label: "Subventions",
              value: "Admissibilité"
            },
            {
              label: "Financement",
              value: "Points SCHL"
            },
            {
              label: "Valeur",
              value: "À la hausse"
            }
          ]}
          cabinLabel="Le logement type"
          cabin={[
            {
              label: "Chambres",
              value: "2"
            },
            {
              label: "Salle de bain",
              value: "1"
            },
            {
              label: "Pièces",
              value: "4½"
            }
          ]}
          asideTitle="Valorisation immobilière"
          asideLabel="Un seul interlocuteur"
          asideDescription="Analyse énergétique, subventions, points SCHL, coordination des travaux : tout ce qui fait monter la valeur de votre immeuble passe par une seule équipe."
          imageSrc="https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797195539239-2eol1nsu.png"
          imageAlt="Building facade view"
          planSrc="https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797195539241-p0vm1x66.png"
          planAlt="Apartment floor plan"
          items={[
            {
              number: "01",
              note: "Seats 4",
              title: "Club suite",
              description: "Four club seats face each other at the front of the cabin, the place to work, talk or watch the sky go by.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/zone-club.webp",
              imageAlt: "Four ivory leather club seats facing each other by the oval windows"
            },
            {
              number: "02",
              note: "Seats 6",
              title: "Dining & conference",
              description: "A full dining table for six that sets for dinner at altitude or clears for a meeting over the Atlantic.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/zone-dining.webp",
              imageAlt: "A walnut dining table set for six with white flowers and crystal"
            },
            {
              number: "03",
              note: "Seats 3 · sleeps 2",
              title: "Entertainment suite",
              description: "A long divan, a large screen and room to stretch out; it makes up into a bed for the night.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/zone-divan.webp",
              imageAlt: "A long ivory leather divan with linen cushions in the entertainment suite"
            },
            {
              number: "04",
              note: "Sleeps 2",
              title: "Principal suite",
              description: "A private stateroom at the rear with a full bed and its own shower, so you land rested.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/zone-suite.webp?_wi=2",
              imageAlt: "The principal stateroom with a made bed and a stone shower beyond"
            }
          ]}
        />
      </div>

      <div id="fleet" data-webild-section="ProductFleetBentoCards" data-webild-section-id="ProductFleetBentoCards-1" data-section="product" data-bg="--deep">
        <ProductFleetBentoCards
          label="The fleet"
          count="06 aircraft"
          title="Sky leaders"
          description="Six aircraft, one family. Built on the same technology and the same cabin language, so whichever you choose, it already feels familiar."
          items={[
            {
              title: "V800",
              tag: "Ultra-long-range",
              description: "The world's longest-range business jet.",
              meta: "Range 8,200 nm · High-speed cruise Mach 0.90",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/fleet-1.webp",
              imageAlt: "Altavento V800 over emerald water",
              focus: "48% 50%",
              href: "#contact"
            },
            {
              title: "V700",
              tag: "Ultra-long-range",
              description: "Business aviation's most spacious cabin.",
              meta: "Range 7,750 nm · High-speed cruise Mach 0.90",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/fleet-2.webp",
              imageAlt: "Altavento V700 over a braided river",
              focus: "58% 50%",
              href: "#contact"
            },
            {
              title: "V600",
              tag: "Large cabin",
              description: "Award-winning style and technology.",
              meta: "Range 6,600 nm · High-speed cruise Mach 0.90",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/fleet-3.webp",
              imageAlt: "Altavento V600 over rippled sand flats",
              focus: "46% 50%",
              href: "#contact"
            },
            {
              title: "V500",
              tag: "Large cabin",
              description: "Next-generation performance and efficiency.",
              meta: "Range 5,300 nm · High-speed cruise Mach 0.90",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/fleet-4.webp",
              imageAlt: "Altavento V500 over the coastline",
              focus: "55% 50%",
              href: "#contact"
            },
            {
              title: "V400",
              tag: "Large cabin",
              description: "A breakthrough of speed and efficiency.",
              meta: "Range 4,200 nm · High-speed cruise Mach 0.88",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/fleet-5.webp",
              imageAlt: "Altavento V400 over a mountain range",
              focus: "40% 50%",
              href: "#contact"
            },
            {
              title: "V300",
              tag: "Super-midsize",
              description: "Super-midsize flight, elevated.",
              meta: "Range 3,600 nm · High-speed cruise Mach 0.84",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/fleet-6.webp",
              imageAlt: "Altavento V300 over open water",
              focus: "62% 50%",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="reach" data-webild-section="StatementVideoDepthStats" data-webild-section-id="StatementVideoDepthStats-1" data-section="statement">
        <StatementVideoDepthStats
          label="Global reach"
          title="8,200 nm"
          description="One side of the world to the other, nonstop."
          stats={[
            {
              label: "Aircraft in the family",
              value: "06"
            },
            {
              label: "High-speed cruise",
              value: "Mach 0.90"
            },
            {
              label: "Passengers, V700",
              value: "Up to 19"
            }
          ]}
          videoSrc="https://storage.googleapis.com/webild/default/templates/private-jets/reach.mp4"
          hevcSrc="https://storage.googleapis.com/webild/default/templates/private-jets/reach-hevc.mp4"
          posterSrc="https://storage.googleapis.com/webild/default/templates/private-jets/reach-poster.jpg"
        />
      </div>

      <div id="support" data-webild-section="FeaturesSupportPhotoCards" data-webild-section-id="FeaturesSupportPhotoCards-1" data-section="features" data-bg="--background" data-bg-edge="hard" data-nav-tone="light">
        <FeaturesSupportPhotoCards
          label="Customer support"
          note="Wherever you land"
          title="Never far from home"
          description="Technicians, parts and engineers on call around the clock, so an aircraft on the other side of the world is looked after as if it never left Savannah."
          items={[
            {
              tag: "On the way",
              title: "Field teams",
              description: "Flown to your aircraft, wherever it is.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/support-1.webp",
              imageAlt: "A field team walking to an aircraft",
              focus: "50% 40%"
            },
            {
              tag: "Worldwide",
              title: "Service centres",
              description: "Company-owned, on every continent.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/support-2.webp",
              imageAlt: "A business jet in a bright service hangar",
              focus: "72% 50%"
            },
            {
              tag: "24 / 7",
              title: "Technical operations",
              description: "Engineers on call, day and night.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/support-3.webp",
              imageAlt: "A technician walking an owner through a service report",
              focus: "45% 50%"
            },
            {
              tag: "In service",
              title: "A global fleet",
              description: "Thousands of aircraft flying today.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/support-4.webp",
              imageAlt: "A row of business jets on an apron below snowy mountains",
              focus: "50% 60%"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactOvalSkyForm" data-webild-section-id="ContactOvalSkyForm-1" data-section="contact" data-bg="--background" data-bg-edge="hard" data-nav-tone="light">
        <ContactOvalSkyForm
          label="Private enquiries"
          title="Begin the journey"
          description="Tell us where you would like to go. A member of our sales team replies personally, in confidence."
          buttonText="Send enquiry"
          skySrc="https://storage.googleapis.com/webild/default/templates/private-jets/sky.jpg"
          cloudsSrc="https://storage.googleapis.com/webild/default/templates/private-jets/clouds.webp"
        />
      </div>
    </>
  );
}
