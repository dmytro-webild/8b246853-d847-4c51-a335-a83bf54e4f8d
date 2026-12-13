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
            sloganLine1="COMMENÇONS NOTRE RELATION"
            sloganLine2="EN CRÉANT DE LA VALEUR"
            subtitle="The V700, ultra-long-range"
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
              }
            ]}
          />
        </div>

        <div id="carousel" data-webild-section="FeaturesLiquidGlassCarousel" data-webild-section-id="FeaturesLiquidGlassCarousel-1" data-section="features">
          <FeaturesLiquidGlassCarousel />
        </div>

        <div id="about" data-webild-section="AboutScrollLitStats" data-webild-section-id="AboutScrollLitStats-1" data-section="about">
          <AboutScrollLitStats
            label="À PROPOS DE SUBCO"
            description="SUBCO, UNE DIVISION DE MAPLESTONE, BÂTIT DES RELATIONS À LONG TERME AVEC LES PROPRIÉTAIRES DE MULTILOGEMENTS EN FAISANT MONTER LA VALEUR DE LEURS IMMEUBLES."
            stats={[
              {
                value: "250M+",
                label: "vALEUR PORTEFEUILLE DE Maplestone"
              },
              {
                value: "07",
                label: "PARTENAIRES QUI NOUS FONT CONFIANCE"
              },
              {
                value: "2645+",
                label: "Logements optimisé"
              }
            ]}
            primaryButton={{
              text: "NOTRE DÉMARCHE",
              href: "#fleet"
            }}
          />
        </div>

      </SkyIntro>

      <FlightChartBackdrop

      />

      <div id="cabin" data-webild-section="FeaturesPlanWipe" data-webild-section-id="FeaturesPlanWipe-1" data-section="features" data-bg="--sky-1,--sky-3,--background,--background" data-bg-edge="hard" data-nav-tone="light">
        <FeaturesPlanWipe
          titleStart="chaque PORTE"
          titleEnd="COMPTE"
          subtitle="ON OPTIMISE L'IMMEUBLE AU COMPLET, LOGEMENT PAR LOGEMENT"
          brand="subco"
          model="V700"
          description="Twenty panoramic oval windows, up to five living areas and a dedicated crew rest, carried at Mach 0.90 to the other side of the world."
          specs={[
            {
              label: "CHAUFFAGE",
              value: "HAUTE EFFICACITÉ"
            },
            {
              label: "CLIMATISATION",
              value: "INCLUSE"
            },
            {
              label: "CONSOMMATION",
              value: "À LA BAISSE"
            },
            {
              label: "SUBVENTIONS",
              value: "ADMISSIBILITÉ"
            },
            {
              label: "FINANCEMENT",
              value: "POINTS SCHL"
            },
            {
              label: "VALEUR",
              value: "À LA HAUSSE"
            }
          ]}
          cabinLabel="LE LOGEMENT TYPE"
          cabin={[
            {
              label: "CHAMBRES",
              value: "56 ft 11 in"
            },
            {
              label: "SALLE DE BAIN",
              value: "8 ft 2 in"
            },
            {
              label: "PIÈCES",
              value: "6 ft 3 in"
            }
          ]}
          asideTitle="VALORISATION IMMOBILIÈRE"
          asideLabel="UN SEUL INTERLOCUTEUR"
          asideDescription="Analyse énergétique, subventions, points SCHL, coordination des travaux : tout ce qui fait monter la valeur de votre immeuble passe par une seule équipe."
          imageSrc="https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797195539239-2eol1nsu.png"
          imageAlt="Building facade view"
          planSrc="https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797195539241-p0vm1x66.png"
          planAlt="Apartment floor plan"
          items={[
            {
              number: "01",
              note: "DIAGNOSTIC",
              title: "ANALYSE DU BÂTIMENT",
              description: "On fait le portrait complet de votre immeuble : consommation, équipements, financement. Vous savez exactement où se cache la valeur.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/zone-club.webp",
              imageAlt: "Four ivory leather club seats facing each other by the oval windows"
            },
            {
              number: "02",
              note: "AIDES",
              title: "SUBVENTIONS",
              description: "On repère les programmes en efficacité énergétique auxquels votre immeuble a droit, et on vous accompagne dans les demandes.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/zone-dining.webp",
              imageAlt: "A walnut dining table set for six with white flowers and crystal"
            },
            {
              number: "03",
              note: "SCHL",
              title: "POINTS APH SELECT",
              description: "On vise les points d'optimisation du programme APH Select de la SCHL. Plus de points, de meilleures conditions de financement.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/zone-divan.webp",
              imageAlt: "A long ivory leather divan with linen cushions in the entertainment suite"
            },
            {
              number: "04",
              note: "TRAVAUX",
              title: "SYSTÈMES HAUTE EFFICACITÉ",
              description: "Des thermopompes haute efficacité admissibles aux subventions, installées par des entrepreneurs qualifiés. On coordonne, vous voyez la valeur monter.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/zone-suite.webp?_wi=2",
              imageAlt: "The principal stateroom with a made bed and a stone shower beyond"
            }
          ]}
        />
      </div>

      <div id="fleet" data-webild-section="ProductFleetBentoCards" data-webild-section-id="ProductFleetBentoCards-1" data-section="product" data-bg="--deep">
        <ProductFleetBentoCards
          label="LES IMMEUBLES"
          count="06 PROFILS"
          title="TROUVEZ VOTRE PROFIL"
          description="Un immeuble de 10 portes ou un portefeuille complet : la démarche s'adapte à votre réalité. Trouvez votre profil et parlons de votre immeuble"
          items={[
            {
              title: "PORTEFEUILLES",
              tag: "Plusieurs immeubles",
              description: "Une stratégie d'ensemble pour tout votre portefeuille.",
              meta: "Analyse immeuble par immeuble · Un seul interlocuteur",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/fleet-1.webp",
              imageAlt: "Altavento V800 over emerald water",
              focus: "48% 50%",
              href: "#contact"
            },
            {
              title: "100 À 250 PORTES",
              tag: "Grand immeuble",
              description: "Là où chaque optimisation pèse le plus.",
              meta: "Subventions · Points SCHL · Haute efficacité",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/fleet-2.webp",
              imageAlt: "Altavento V700 over a braided river",
              focus: "58% 50%",
              href: "#contact"
            },
            {
              title: "50 À 99 PORTES",
              tag: "Moyen-grand",
              description: "Un plan clair, logement par logement.",
              meta: "Subventions · Points SCHL · Haute efficacité",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/fleet-3.webp",
              imageAlt: "Altavento V600 over rippled sand flats",
              focus: "46% 50%",
              href: "#contact"
            },
            {
              title: "25 À 49 PORTES",
              tag: "Moyen",
              description: "On coordonne, vous suivez les résultats.",
              meta: "Subventions · Points SCHL · Haute efficacité",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/fleet-4.webp",
              imageAlt: "Altavento V500 over the coastline",
              focus: "55% 50%",
              href: "#contact"
            },
            {
              title: "10 À 24 PORTES",
              tag: "Petit multilogement",
              description: "La même démarche, adaptée à votre taille.",
              meta: "Subventions · Points SCHL · Haute efficacité",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/fleet-5.webp",
              imageAlt: "Altavento V400 over a mountain range",
              focus: "40% 50%",
              href: "#contact"
            },
            {
              title: "GESTIONNAIRES",
              tag: "Gestion immobilière",
              description: "Vous gérez pour des propriétaires ? \nOn travaille avec vous.",
              meta: "Un partenaire pour tous vos immeubles",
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
          label="LE RÉSULTAT"
          title="150 M$+"
          description="DE potentiel VALEUR AJOUTÉE pour vos immeuble"
          stats={[
            {
              label: "PARTENAIRES",
              value: "07"
            },
            {
              label: "STRATÉGIES",
              value: "Mach 0.90"
            },
            {
              label: "INTERLOCUTEUR",
              value: "UN SEUL"
            }
          ]}
          videoSrc="https://storage.googleapis.com/webild/default/templates/private-jets/reach.mp4"
          hevcSrc="https://storage.googleapis.com/webild/default/templates/private-jets/reach-hevc.mp4"
          posterSrc="https://storage.googleapis.com/webild/default/templates/private-jets/reach-poster.jpg"
        />
      </div>

      <div id="support" data-webild-section="FeaturesSupportPhotoCards" data-webild-section-id="FeaturesSupportPhotoCards-1" data-section="features" data-bg="--background" data-bg-edge="hard" data-nav-tone="light">
        <FeaturesSupportPhotoCards
          label="NOTRE ÉQUIPE"
          note="UNE DIVISION DE MAPLESTONE"
          title={"DERRIÈRE\nChaque relation"}
          description="Une équipe serrée, un seul interlocuteur. Vous parlez directement aux gens qui analysent votre immeuble, bâtissent votre stratégie et suivent les résultats."
          items={[
            {
              tag: "Président",
              title: "Marc-André Pilon",
              description: "Direction et stratégie",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/support-1.webp",
              imageAlt: "A field team walking to an aircraft",
              focus: "50% 40%"
            },
            {
              tag: "Co-Propriétaire",
              title: "Jacob Fradette",
              description: "Relations avec les partenaires",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/support-2.webp",
              imageAlt: "A business jet in a bright service hangar",
              focus: "72% 50%"
            },
            {
              tag: "Partenaire",
              title: "Jean-Sebastien Bergeron",
              description: "Financement et points SCHL",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/support-3.webp",
              imageAlt: "A technician walking an owner through a service report",
              focus: "45% 50%"
            },
            {
              tag: "Directeur",
              title: "Benjamin Bourdeau",
              description: "Analyse et subventions",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/private-jets/support-4.webp",
              imageAlt: "A row of business jets on an apron below snowy mountains",
              focus: "50% 60%"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactOvalSkyForm" data-webild-section-id="ContactOvalSkyForm-1" data-section="contact" data-bg="--background" data-bg-edge="hard" data-nav-tone="light">
        <ContactOvalSkyForm
          label="NOUS JOINDRE"
          title="PARLONS DE VOTRE IMMEUBLE"
          description="Parlez-nous un peu de votre immeuble. Un membre de notre équipe vous rappelle personnellement, en toute confidentialité."
          buttonText="ENVOYER MA DEMANDE "
          skySrc="https://storage.googleapis.com/webild/default/templates/private-jets/sky.jpg"
          cloudsSrc="https://storage.googleapis.com/webild/default/templates/private-jets/clouds.webp"
        />
      </div>
    </>
  );
}
