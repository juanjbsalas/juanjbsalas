import {
  Bullets,
  Figure,
  PROSE,
  ResearchPage,
  ResearchSection,
  Strong,
  SUBHEADING,
  Table,
  researchMetadata,
} from '@/components/Research'

const TITLE = 'A Systems Engineering Model for the Upstate South Carolina Electrical Energy System'
const DESCRIPTION =
  'A SysML model of the electrical grid that serves 18 counties of Upstate South Carolina: its power plants, storage, transmission lines, substations, utilities and customers. A systems engineering research project at Wofford College.'
const REPORT_PDF = '/papers/upstate-energy-system-model.pdf'
const IMAGES = '/images/upstate-energy-system-model'

export const metadata = researchMetadata(TITLE, DESCRIPTION, '/projects/upstate-energy-system-model/')

const STATS = [
  { value: '18', label: 'South Carolina counties covered' },
  { value: '76', label: 'generating facilities identified' },
  { value: '1.5M+', label: 'customers on the system' },
  { value: '100+', label: 'data sources documented' },
]

const COVERAGE = [
  ['Generating facilities', '76'],
  ['Pumped-storage facilities', '3'],
  ['Transmission lines, 500 kV', '6'],
  ['Transmission lines, 230 kV', '62'],
  ['Transmission lines, 110 kV', '200+'],
  ['Substations, 500 kV', '6'],
  ['Substations, 230 kV', '35'],
  ['Substations, 110 kV', '400+'],
  ['Power providers', '32'],
  ['Customers', '1.5M+'],
]

export default function UpstateEnergySystemModel() {
  return (
    <ResearchPage
      date="May 2024 – May 2025"
      title={TITLE}
      lead={
        <>
          A model, written in SysML, of the electrical grid that serves Upstate South Carolina: its power plants,
          storage facilities, transmission lines, substations, utilities and customers, with the sources of its data
          documented. I built it with two other Wofford College students under Dr. John MacCarthy, and advisors
          from Duke Energy Carolinas, Clemson, the South Carolina Energy Office and Conservation Voters of South
          Carolina reviewed it twice.
        </>
      }
      stats={STATS}
      reportHref={REPORT_PDF}
      hero={
        <Figure
          src={`${IMAGES}/grid-map.webp`}
          alt="Map of the Upstate South Carolina counties, from Oconee to Kershaw, covered with dozens of small boxes joined by thin lines: one box for each power plant, storage facility, transmission line and substation in the model"
          width={1377}
          height={834}
          priority
        >
          The model’s system diagram, laid over the counties it covers. Blue boxes are power plants and storage
          facilities, green boxes are transmission lines and purple boxes are substations. The lines are the
          connections between them.
        </Figure>
      }
      credits={
        <>
          <p>
            <Strong>Team:</Strong> Dr. John MacCarthy (principal investigator), Whittaker Theo (generation, and
            integration of the model), Bobbi Timmerman (transmission lines and substations) and Juan Salas (storage,
            customers and the environment), Wofford College. <Strong>Advisors:</Strong> consultants from Duke Energy
            Carolinas, Clemson’s Electrical and Computer Engineering Department, the South Carolina Energy Office and
            Conservation Voters of South Carolina. <Strong>Funding:</Strong> South Carolina EPSCoR Program, award
            24-SA03.
          </p>
          <p>
            <Strong>Data:</Strong> the U.S. Energy Information Administration, Duke Energy, Find Energy, and the U.S.
            Department of Energy’s 2022 storage cost assessment by Viswanathan and co-authors. The diagrams come
            from the team’s SysML model. The full method, attribute lists and references are in the technical
            report.
          </p>
        </>
      }
    >
      <ResearchSection id="problem" title="Why it matters">
        <div className={PROSE}>
          <p>
            The grid that serves Upstate South Carolina is a system of systems: 32 power companies, electric
            cooperatives and municipal utilities, thousands of miles of transmission lines and more than 1.5 million
            customers. Duke Energy Carolinas, which provides about 44% of the Upstate’s power, expects energy use on
            its grid to grow about 11% in ten years.
          </p>
          <p>
            Software that simulates power grids exists, and so do SysML models of generic microgrids, but we found no
            SysML model of a real, large-scale grid. Dr. MacCarthy proposed building one for the Upstate: a model
            and a database that help students and the public understand the system and the questions about its
            future, such as how to meet growing demand at a reasonable cost while limiting greenhouse gas emissions.
          </p>
        </div>
      </ResearchSection>

      <ResearchSection id="data" title="Data">
        <Bullets
          items={[
            <>
              <Strong>Scope.</Strong> The 18 South Carolina counties served by Duke Energy Carolinas: the 11 of the
              Upstate and 7 from the middle of the state. Generating facilities of 10 MW or more and transmission
              lines of 100 kV or more are modeled one by one.
            </>,
            <>
              <Strong>Sources.</Strong> More than 100, each recorded in the project’s Model Description Document.
              The main ones are the U.S. Energy Information Administration (EIA), Duke Energy’s 2023 Carolinas
              Resource Plan, ArcGIS maps of U.S. power plants and transmission lines, and Wikipedia as a starting
              point. We used ChatGPT to find more sources, never as a source of data.
            </>,
            <>
              <Strong>Customers.</Strong> EIA’s 2022 electricity profile of South Carolina for customer counts,
              energy use and rates, and Find Energy for figures by power company.
            </>,
            <>
              <Strong>Costs.</Strong> EIA’s Annual Energy Outlook 2022 for generation, the U.S. Department of
              Energy’s 2022 Grid Energy Storage Technology Cost and Performance Assessment (Viswanathan et al.) for
              storage, the Connecticut Siting Council for transmission lines and the Western Electricity
              Coordinating Council for substations.
            </>,
          ]}
        />
      </ResearchSection>

      <ResearchSection id="model" title="Model">
        <div className={PROSE}>
          <p>
            We followed the approach of the INCOSE Systems Engineering Handbook: define the system, the people who
            act on it and the outside systems it depends on, set its top-level requirements and performance
            measures, then describe each element and its key attributes. The model is written in SysML, the Systems
            Modeling Language, in CATIA Magic Systems of Systems Architect.
          </p>
        </div>
        <Figure
          src={`${IMAGES}/domain.webp`}
          alt="SysML block definition diagram. The domain splits into the energy system, with generation, storage, transmission line and distribution elements; the actors, who are users, maintenance crews and construction crews; and the environment, made up of the physical environment, power companies, fuel providers and construction companies"
          width={1297}
          height={583}
        >
          The top of the model: the system and its four elements, the people who act on it, and its environment.
        </Figure>
        <Bullets
          items={[
            <>
              <Strong>Use cases</Strong> for the system and each element, such as “Provide Power”.
            </>,
            <>
              <Strong>Block definition diagrams</Strong> for structure: logical ones for classes, such as types of
              power plant, and physical ones for real objects, such as one plant with its attribute values.
            </>,
            <>
              <Strong>State machine diagrams</Strong> for the states an element can be in and what moves it from one
              to the next.
            </>,
            <>
              <Strong>Internal block diagrams</Strong> for the interfaces between elements and what passes over
              them.
            </>,
          ]}
        />
        <div className={PROSE}>
          <p>
            The four advisors reviewed the work twice: after the first round of data collection, and when the model
            was complete. Their feedback went into the model both times.
          </p>
          <p>
            Beyond the original scope, the team added simplified cost models: a levelized cost of energy for eight
            generation technologies, a life-cycle cost for transmission lines and substations, a comparison of
            storage costs, and a proof-of-concept estimate of CO2 emissions by type of power plant.
          </p>
        </div>
      </ResearchSection>

      <ResearchSection id="results" title="Results">
        <h3 className={SUBHEADING}>What the model covers</h3>
        <Table
          caption="Elements of the Upstate electrical energy system and how many of each the team found"
          columns={[{ label: 'Element' }, { label: 'In the Upstate', right: true }]}
          rows={COVERAGE}
          width="max-w-md"
        />
        <div className={PROSE}>
          <p>
            The generating facilities are 3 nuclear stations, 8 natural gas plants, 23 hydroelectric plants, 27
            solar farms, 6 biomass plants and 9 petroleum plants. Each modeled facility, line and substation is a
            block with its own attribute values, such as capacity, voltage, operating life and cost. The system
            diagram shows only the 500 kV and 230 kV lines and substations, to stay readable.
          </p>
        </div>
        <Figure
          src={`${IMAGES}/grid-detail.webp`}
          alt="Close-up of the system diagram over Oconee and Pickens counties: blocks for the Bad Creek and Jocassee pumped-storage facilities, transmission lines and substations such as Jocassee Tie, each listing its attribute values, joined by lines"
          width={1194}
          height={851}
        >
          A close-up over Oconee and Pickens counties. Each block lists its attribute values: the Bad Creek and
          Jocassee pumped-storage facilities in blue, transmission lines in green and substations in purple.
        </Figure>

        <h3 className={SUBHEADING}>Who uses the power</h3>
        <div className={PROSE}>
          <p>
            In South Carolina in 2022, residential customers were 86% of customers and used 39% of the electricity.
            Industrial customers were about 0.1% of customers and used 32%. A residential customer paid 13.59 cents
            per kWh, almost twice the industrial rate of 7.13 cents. These are the Energy Information
            Administration’s figures for the state: we could not get the breakdown for the Upstate alone, so the
            model uses them.
          </p>
        </div>

        <h3 className={SUBHEADING}>What storage and transmission cost</h3>
        <div className={PROSE}>
          <p>
            The Upstate’s three storage facilities are all pumped-storage hydroelectric plants. In the Department of
            Energy’s 2022 figures, a 100 MW facility that discharges for 24 hours costs $0.11 per kWh with
            compressed air, $0.15 with pumped hydro, $0.23 with molten salt and $0.27 with lithium-ion batteries. At
            1,000 MW for 100 hours the gap is wider: $0.12 for compressed air and $0.92 for lithium-ion. Wherever
            the two could be compared, compressed air was the cheapest and lithium-ion the most expensive.
          </p>
          <p>
            Over its life, a generic transmission line costs about $55,000 per mile per year and a generic 230 kV
            substation about $2.2 million per year. Both figures matched the advisors’ own estimates.
          </p>
        </div>
      </ResearchSection>

      <ResearchSection id="role" title="My role">
        <Bullets
          items={[
            <>
              <Strong>Storage.</Strong> Researched the Upstate’s three pumped-storage facilities and three other
              storage technologies (lithium-ion batteries, compressed air and molten salt), and put together the
              storage cost comparison above.
            </>,
            <>
              <Strong>Customers.</Strong> Collected customer counts, energy use and rates for residential, commercial
              and industrial customers, and demand by season and time of day.
            </>,
            <>
              <Strong>Environment.</Strong> Collected data on the 32 power providers that serve the Upstate and on
              the physical environment: sun, weather and water supply.
            </>,
            <>
              <Strong>SysML model.</Strong> Worked on the SysML blocks and diagrams for these three elements in Magic
              Systems of Systems Architect.
            </>,
            <>
              <Strong>Documentation.</Strong> Wrote the sections of the Model Description Document on these
              elements, with their sources.
            </>,
            <>
              <Strong>Presenting and review.</Strong> Presented my part at the Simpsonville Rotary Club (September
              2024), Wofford’s Family Week (poster, October 2024), Wofford’s Fall 2024 Student Research Presentations
              (November 2024) and the South Carolina EPSCoR conference (talk and poster, April 2025), and took part
              in the review meetings with the advisors.
            </>,
          ]}
        />
        <Figure
          src={`${IMAGES}/environment.webp`}
          alt="SysML block definition diagram of the environment: blocks for power company, fuel providers, construction companies, maintenance companies and the physical environment, each listing its attributes, with water supply, sun and weather under the physical environment"
          width={1048}
          height={486}
        >
          The environment, one of the three elements I was responsible for.
        </Figure>
      </ResearchSection>

      <ResearchSection id="limits" title="Limits and next steps">
        <Bullets
          items={[
            'The cost models are simplified. The levelized cost of energy has no discount rate, which all four advisors said it should have, and we found no retirement costs. One advisor disagreed with how it ranks generation technologies, and other sources rank them differently, so this page does not quote it.',
            'Customer types, energy use, rates and CO2 emissions are figures for South Carolina as a whole. We could not get them for the Upstate alone.',
            'We found no reliability data: no availability, time between critical failures or down time, for the system or for any element.',
            'For national security reasons, the substation that most power plants and lines connect to is not public, so many connections are missing from the model.',
            'Distribution is reduced to substations, and CO2 is the only pollutant modeled. The next steps named in the report are to cover the whole state, add other pollutants, make the cost and greenhouse gas model executable and, eventually, build a digital twin of the state’s grid.',
          ]}
        />
      </ResearchSection>
    </ResearchPage>
  )
}
