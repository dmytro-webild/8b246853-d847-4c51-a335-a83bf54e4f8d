import HeroCabinWindow from "@/components/sections/hero/HeroCabinWindow";
import FeaturesJetFlyby from "@/components/sections/features/FeaturesJetFlyby";
import AboutScrollLitStats from "@/components/sections/about/AboutScrollLitStats";
import FeaturesPlanWipe from "@/components/sections/features/FeaturesPlanWipe";
import FeaturesGlobeBoardingPass from "@/components/sections/features/FeaturesGlobeBoardingPass";
import ProductFleetBentoCards from "@/components/sections/product/ProductFleetBentoCards";
import StatementVideoDepthStats from "@/components/sections/statement/StatementVideoDepthStats";
import AboutCraftPortraitList from "@/components/sections/about/AboutCraftPortraitList";
import FeaturesSupportPhotoCards from "@/components/sections/features/FeaturesSupportPhotoCards";
import ContactOvalSkyForm from "@/components/sections/contact/ContactOvalSkyForm";
import LoaderGradientMaskWipe from "@/components/loaders/LoaderGradientMaskWipe";
import FlightChartBackdrop from "@/components/kit/FlightChartBackdrop";
import SkyIntro from "@/components/kit/SkyIntro";

export default function HomePage() {
  return (
    <>
      <LoaderGradientMaskWipe
        brand="Altavento"
        tagline="Ultra-long-range private aviation"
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
            titleStart="ILS NOUS FONT"
            titleEnd="CONFIANCE."
            subtitle="Nous accompagnons les propriétaires et les investisseurs immobiliers dans l'optimisation énergétique et la valorisation de leurs immeubles."
            specs={[
              {
                label: "Immeubles valorisés",
                value: "+120"
              },
              {
                label: "Performance énergétique",
                value: "-35% CO₂"
              },
              {
                label: "Subventions SCHL",
                value: "100% gérées"
              }
            ]}
          />
        </div>

        <div id="about" data-webild-section="AboutScrollLitStats" data-webild-section-id="AboutScrollLitStats-1" data-section="about">
          <AboutScrollLitStats
            label="About Altavento"
            description="Six decades building aircraft that fly further, climb higher and land quieter than anything else in the sky."
            stats={[
              {
                value: "1958",
                label: "First flight, Altavento I"
              },
              {
                value: "06",
                label: "Aircraft in today's family"
              },
              {
                value: "8,200",
                unit: "nm",
                label: "Longest range, V800"
              }
            ]}
            primaryButton={{
              text: "Explore the fleet",
              href: "#fleet"
            }}
          />
        </div>

      </SkyIntro>

      <FlightChartBackdrop

      />

      <div id="cabin" data-webild-section="FeaturesPlanWipe" data-webild-section-id="FeaturesPlanWipe-1" data-section="features" data-bg="--sky-1,--sky-3,--background,--background" data-bg-edge="hard" data-nav-tone="light">
        <FeaturesPlanWipe
          titleStart="Room to"
          titleEnd="breathe"
          subtitle="The most spacious cabin in business aviation"
          brand="Altavento"
          model="V700"
          description="Twenty panoramic oval windows, up to five living areas and a dedicated crew rest, carried at Mach 0.90 to the other side of the world."
          specs={[
            {
              label: "Range",
              value: "7,750 nm"
            },
            {
              label: "High-speed cruise",
              value: "Mach 0.90"
            },
            {
              label: "Passengers",
              value: "Up to 19"
            },
            {
              label: "Living areas",
              value: "Up to 5"
            },
            {
              label: "Max altitude",
              value: "51,000 ft"
            },
            {
              label: "Panoramic windows",
              value: "20"
            }
          ]}
          cabinLabel="Cabin"
          cabin={[
            {
              label: "Length",
              value: "56 ft 11 in"
            },
            {
              label: "Width",
              value: "8 ft 2 in"
            },
            {
              label: "Height",
              value: "6 ft 3 in"
            }
          ]}
          asideTitle="Ultra-long-range aircraft"
          asideLabel="Direct access to anywhere"
          asideDescription="Club seating, a dining table for six, a full-length divan and a private stateroom with shower, laid out over the largest cabin Altavento has ever built."
          imageSrc="https://img.b2bpic.net/free-photo/skyscrapers-dubai-marina_231208-7597.jpg"
          imageAlt="Skyscrapers in Dubai Marina."
          planSrc="https://storage.googleapis.com/webild/default/templates/private-jets/blueprint.webp"
          planAlt="Cabin plan of the V700: club seating, dining, divan, stateroom and aft lavatory"
          items={[
            {
              number: "01",
              note: "Seats 4",
              title: "Club suite",
              description: "Four club seats face each other at the front of the cabin, the place to work, talk or watch the sky go by.",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-castle-interior-design_23-2151010549.jpg",
              imageAlt: "Beautiful castle interior design"
            },
            {
              number: "02",
              note: "Seats 6",
              title: "Dining & conference",
              description: "A full dining table for six that sets for dinner at altitude or clears for a meeting over the Atlantic.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-comfortable-couch-sofa-concept_1194-638678.jpg",
              imageAlt: "modern comfortable couch or sofa concept"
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
              imageSrc: "https://img.b2bpic.net/free-photo/modern-luxury-homes-city-skyline-along-calm-waterfront-sunset_1308-189636.jpg",
              imageAlt: "Modern Luxury Homes and City Skyline Along a Calm Waterfront at Sunset"
            }
          ]}
        />
      </div>

      <div id="global" data-webild-section="FeaturesGlobeBoardingPass" data-webild-section-id="FeaturesGlobeBoardingPass-1" data-section="features" data-bg="--sky-1,--sky-5,--accent,--sky-6,--sky-7,--deep">
        <FeaturesGlobeBoardingPass
          title="Fly anywhere"
          cities={[
            "New York",
            "London",
            "Dubai",
            "Tokyo",
            "Paris",
            "Monaco",
            "Aspen",
            "Shanghai",
            "Rio de Janeiro",
            "São Paulo"
          ]}
          word="Global"
          pass={{
            number: "1958",
            label: "First flight, Altavento I",
            brand: "Altavento",
            description: "From the first Altavento I to the V800, every aircraft has carried the same promise: further, faster and quieter than anything else in the sky."
          }}
          route={{
            label: "Nonstop",
            model: "V700",
            from: {
              code: "NYC",
              city: "New York"
            },
            to: {
              code: "LON",
              city: "London"
            },
            stats: [
              {
                label: "Distance",
                value: "≈ 3,000 nm"
              },
              {
                label: "Flight time",
                value: "≈ 6 h 45"
              },
              {
                label: "Cruise",
                value: "Mach 0.90"
              },
              {
                label: "Arrive",
                value: "Rested"
              }
            ],
            description: "Breakfast in Manhattan, dinner in Mayfair, and enough range left over to keep going."
          }}
          description="Wherever you are headed, nonstop, in total comfort"
          links={[
            {
              text: "Savannah, Georgia",
              href: "#contact"
            },
            {
              text: "Contact us",
              href: "#contact"
            }
          ]}
          note="For inquiries"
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
              imageSrc: "https://img.b2bpic.net/free-photo/giant-glass-bulding_1203-811.jpg",
              imageAlt: "Giant glass bulding",
              focus: "48% 50%",
              href: "#contact"
            },
            {
              title: "V700",
              tag: "Ultra-long-range",
              description: "Business aviation's most spacious cabin.",
              meta: "Range 7,750 nm · High-speed cruise Mach 0.90",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-interior-design-interior_23-2151929565.jpg",
              imageAlt: "Modern interior design interior",
              focus: "58% 50%",
              href: "#contact"
            },
            {
              title: "V600",
              tag: "Large cabin",
              description: "Award-winning style and technology.",
              meta: "Range 6,600 nm · High-speed cruise Mach 0.90",
              imageSrc: "https://img.b2bpic.net/free-photo/small-bathroom-space-with-modern-style-furniture_23-2150864622.jpg",
              imageAlt: "Small bathroom space with modern style furniture",
              focus: "46% 50%",
              href: "#contact"
            },
            {
              title: "V500",
              tag: "Large cabin",
              description: "Next-generation performance and efficiency.",
              meta: "Range 5,300 nm · High-speed cruise Mach 0.90",
              imageSrc: "https://img.b2bpic.net/free-photo/brown-sofa-white-living-room-with-copy-space_43614-886.jpg",
              imageAlt: "Brown sofa in white living room with copy space",
              focus: "55% 50%",
              href: "#contact"
            },
            {
              title: "V400",
              tag: "Large cabin",
              description: "A breakthrough of speed and efficiency.",
              meta: "Range 4,200 nm · High-speed cruise Mach 0.88",
              imageSrc: "https://img.b2bpic.net/free-photo/decorated-interior-christmas-beautiful-christmas-tree-near-modern-expensive-couch-big-clock-with-roman-numbers_132075-11378.jpg",
              imageAlt: "Decorated interior for Christmas. Beautiful Christmas tree near modern expensive couch and big clock with Roman numbers.",
              focus: "40% 50%",
              href: "#contact"
            },
            {
              title: "V300",
              tag: "Super-midsize",
              description: "Super-midsize flight, elevated.",
              meta: "Range 3,600 nm · High-speed cruise Mach 0.84",
              imageSrc: "https://img.b2bpic.net/free-photo/luxury-holiday-home_23-2151918212.jpg",
              imageAlt: "Luxury holiday home",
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
          videoSrc="https://videos.pexels.com/video-files/17242140/17242140-hd_1280_720_24fps.mp4"
          hevcSrc="https://storage.googleapis.com/webild/default/templates/private-jets/reach-hevc.mp4"
          posterSrc="https://storage.googleapis.com/webild/default/templates/private-jets/reach-poster.jpg"
        />
      </div>

      <div id="craft" data-webild-section="AboutCraftPortraitList" data-webild-section-id="AboutCraftPortraitList-1" data-section="about" data-bg="--background" data-bg-edge="hard" data-nav-tone="light">
        <AboutCraftPortraitList
          label="Craftsmanship"
          title="Made by hand"
          description="Every cabin is finished by people who have spent their careers on a single craft. Leather is cut, stitched and fitted by hand, veneers are book-matched from one log, and every panel is tuned for quiet before it leaves the hangar."
          items={[
            {
              title: "Leather",
              description: "Hand-stitched, chosen hide by hide."
            },
            {
              title: "Veneer",
              description: "Book-matched from a single log."
            },
            {
              title: "Acoustics",
              description: "The quietest cabins in business aviation."
            },
            {
              title: "Air",
              description: "100% fresh air, never recirculated."
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/still-life-fashion-designer-s-office_23-2151273092.jpg"
          imageAlt="Still life of fashion designers office"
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
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-signing-clipboard_23-2148230193.jpg",
              imageAlt: "Businessman signing on a clipboard",
              focus: "50% 40%"
            },
            {
              tag: "Worldwide",
              title: "Service centres",
              description: "Company-owned, on every continent.",
              imageSrc: "https://img.b2bpic.net/free-photo/serious-diverse-business-colleagues-discussing-project_74855-1246.jpg",
              imageAlt: "Serious diverse business colleagues discussing project",
              focus: "72% 50%"
            },
            {
              tag: "24 / 7",
              title: "Technical operations",
              description: "Engineers on call, day and night.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-happy-couple-their-real-estate-agent-having-meeting-office-focus-is-man_637285-6125.jpg",
              imageAlt: "Young happy couple and their real estate agent having a meeting in the office Focus is on man",
              focus: "45% 50%"
            },
            {
              tag: "In service",
              title: "A global fleet",
              description: "Thousands of aircraft flying today.",
              imageSrc: "https://img.b2bpic.net/free-photo/writing-real-estate-agent-holding-house_23-2147797622.jpg",
              imageAlt: "Writing real estate agent holding house",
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
