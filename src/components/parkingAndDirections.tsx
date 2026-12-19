import greatParkParkingLots from "@/../public/images/great-park-parking-lots.png";
import directionsGridlock from "@/../public/images/woodbridge-gridlock.png";
import Image from "next/image";
import { Accordion, Modal } from "@heroui/react";
import { ReactNode } from "react";
import clsx from "clsx";
import { siteConfig } from "@/config/site";
import { ParkingInstructionType, ParkingInstructionTypes } from "@/types";
import { getBaseLinkStyle, getParagraphStyle, getSubheaderStyle } from "@/styles/styles";
import { dates } from "@/config/dates";
import { urls } from "@/config/data";
import ButtonLink from "@/components/buttonLink";
import StyledAlert from "@/components/styledAlert";
import StyledButton from "./styledButton";
import ParagraphLink from "@/components/paragraphLink";
import SectionHeading from "@/components/sectionHeading";

const locations = {
  lot0: "33.67441530099316%2C-117.74813794406717",
  lot1: "33.67415547083599%2C-117.74815275109665",
  lot2: "33.67614981951949%2C-117.74483361819793",
  lot3: "33.67435940869166%2C-117.74097384535757",
  lot4: "33.67535880565344%2C-117.73544093394585",
  lot5: "33.669419217851036%2C-117.73792923917985",
  lot6: "33.668434811890535%2C-117.74149029360404",
  lot7: "33.66996071213284%2C-117.74523029229603",
  lot8: "33.66905734418818%2C-117.73574196690696",
  portolaChinon: "33.67424716551163%2C-117.71482275547011",
  portolaCadence: "33.67257862990563%2C-117.71576210656995",
  portolaMerit: "33.670865494647906%2C-117.71242756986437",
  busStaging: "33.66811163961207%2C-117.76805627347623",
  waypoint: "33.69166722737075%2C-117.76647333982905",
};

const instructions: ParkingInstructionTypes = {
  freewayToLot0: {
    accordionTitle: "Lot 0",
    description: "200 meter walk (2 min) to finish line",
    location: locations.lot0,
    includeWaypoint: true,
    modalLinkLabel: "freeway",
    modalTitle: "Freeway to Lot 0",
  },
  freewayToLot1: {
    accordionTitle: "Lot 1",
    description: "150 meter walk (1 min) to finish line",
    location: locations.lot1,
    includeWaypoint: true,
    modalLinkLabel: "freeway",
    modalTitle: "Freeway to Lot 1",
  },
  freewayToLot2: {
    accordionTitle: "Lot 2",
    description: "250 meter walk (3 min) to finish line",
    location: locations.lot2,
    includeWaypoint: true,
    modalLinkLabel: "freeway",
    modalTitle: "Freeway to Lot 2",
  },
  freewayToLot3: {
    accordionTitle: "Lot 3",
    description: "300 meter walk (5 min) to finish line",
    location: locations.lot3,
    includeWaypoint: true,
    modalLinkLabel: "freeway",
    modalTitle: "Freeway to Lot 3",
  },
  freewayToLot4: {
    accordionTitle: "Lot 4",
    description: "800 meter walk (9 min) to finish line",
    location: locations.lot4,
    includeWaypoint: true,
    modalLinkLabel: "freeway",
    modalTitle: "Freeway to Lot 4",
  },
  freewayToLot5: {
    accordionTitle: "Lot 5",
    description: "1500 meter walk (12 min) to finish line",
    location: locations.lot5,
    includeWaypoint: true,
    modalLinkLabel: "freeway",
    modalTitle: "Freeway to Lot 5",
  },
  freewayToLot6: {
    accordionTitle: "Lot 6",
    description: "800 meter walk (8 min) to finish line",
    location: locations.lot6,
    includeWaypoint: true,
    modalLinkLabel: "freeway",
    modalTitle: "Freeway to Lot 6",
  },
  freewayToLot7: {
    accordionTitle: "Lot 7",
    description: "600 meter walk (5 min) to finish line",
    location: locations.lot7,
    includeWaypoint: true,
    modalLinkLabel: "freeway",
    modalTitle: "Freeway to Lot 7",
  },
  freewayToLot8: {
    accordionTitle: "Lot 8 (Wild Rivers)",
    description: "1600 meter walk (14 min) to finish line",
    location: locations.lot8,
    includeWaypoint: true,
    modalLinkLabel: "freeway",
    modalTitle: "Freeway to Lot 8 (Wild Rivers)",
  },
  freewayToPortolaEntrance1: {
    description: "Entrance 1 - Off Chinon (west side of school)",
    location: locations.portolaChinon,
    includeWaypoint: true,
    modalLinkLabel: "freeway",
    modalTitle: "Freeway to Portola Entrance 1",
  },
  freewayToPortolaEntrance2: {
    description: "Entrance 2 - Off Cadence",
    location: locations.portolaCadence,
    includeWaypoint: true,
    modalLinkLabel: "freeway",
    modalTitle: "Freeway to Portola Entrance 2",
  },
  freewayToPortolaEntrance3: {
    description: "Entrance 3 - Off Merit (east side by stadium)",
    location: locations.portolaMerit,
    includeWaypoint: true,
    modalLinkLabel: "freeway",
    modalTitle: "Freeway to Portola Entrance 3",
  },
  freewayToRunnerDropoffAndPickup: {
    description: "Runner dropoff and pickup (Lot 4)",
    location: locations.lot4,
    includeWaypoint: true,
    modalLinkLabel: "freeway",
    modalTitle: "Freeway to runner dropoff and pickup (Lot 4)",
  },
  freewayToTeamDropoff: {
    description: "Team dropoff (Lot 1)",
    location: locations.lot1,
    includeWaypoint: true,
    modalLinkLabel: "freeway",
    modalTitle: "Freeway to team dropoff (Lot 1)",
  },
  teamDropoffToBusStagingArea: {
    description: "Bus staging area",
    location: locations.busStaging,
    includeWaypoint: false,
    modalLinkLabel: "team dropoff",
    modalTitle: "Team dropoff to bus staging area",
  },
  busStagingAreaToTeamPickup: {
    description: "Team pickup (Lot 1)",
    location: locations.lot1,
    includeWaypoint: false,
    modalLinkLabel: "bus staging area",
    modalTitle: "Bus staging area to team pickup (Lot 1)",
  },
};

const instructionSections = {
  spectators: "Spectators",
  runnerDropoffAndPickup: "Runner dropoff and pickup",
  buses: "Buses",
};

function InstructionModal({ instruction }: { instruction: ParkingInstructionType }) {
  return (
    <Modal>
      <Modal.Trigger className={getBaseLinkStyle(true, true)}>
        Turn by turn instructions from {instruction.modalLinkLabel}
      </Modal.Trigger>
      <Modal.Backdrop>
        <Modal.Container size="lg" placement="top" scroll="inside">
          <Modal.Dialog className="bg-surface">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading className="text-lg font-semibold">
                {instruction.modalTitle}
              </Modal.Heading>
            </Modal.Header>
            <Modal.Body className="mt-4 space-y-3 text-base text-foreground">
              <ModalBodyInternal instruction={instruction} />
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}

function MainAccordionItem({
  instructionSection,
  children,
}: {
  instructionSection: string;
  children?: ReactNode;
}) {
  return (
    <AccordionItem
      accordionTitle={instructionSection}
      accordionTitleClassNameOverride={getParagraphStyle(true)}
    >
      {children}
    </AccordionItem>
  );
}

function SpectatorsAccordionItem() {
  return (
    <>
      <p>All vehicles (including school vans) will park in Lots 0 through 7 (excluding Lot 1).</p>

      <Accordion>
        <SpectatorLotAccordionItem instruction={instructions.freewayToLot0} />
        {/* <SpectatorLotAccordionItem instruction={instructions.freewayToLot1} /> */}
        <SpectatorLotAccordionItem instruction={instructions.freewayToLot2} />
        <SpectatorLotAccordionItem instruction={instructions.freewayToLot3} />
        <SpectatorLotAccordionItem instruction={instructions.freewayToLot4} />
        <SpectatorLotAccordionItem instruction={instructions.freewayToLot5} />
        <SpectatorLotAccordionItem instruction={instructions.freewayToLot6} />
        <SpectatorLotAccordionItem instruction={instructions.freewayToLot7} />
        <SpectatorLotAccordionItem instruction={instructions.freewayToLot8} />
        {/* <SpectatorLotPortolaAccordionItem /> */}
      </Accordion>
    </>
  );
}

function RunnerDropoffAndPickupAccordionItem() {
  return <DescriptionMapModalInDiv instruction={instructions.freewayToRunnerDropoffAndPickup} />;
}

function BusesAccordionItem() {
  return (
    <div className="space-y-4">
      <p>
        Drop off and pick up teams in Lot 1 on Phantom. Coordinate pickup via phone call when your
        team is ready to leave.
      </p>
      <DescriptionMapModalInDiv instruction={instructions.freewayToTeamDropoff} />
      <DescriptionMapModalInDiv instruction={instructions.teamDropoffToBusStagingArea} />
      <DescriptionMapModalInDiv instruction={instructions.busStagingAreaToTeamPickup} />
    </div>
  );
}

function Instructions() {
  return (
    <div className="w-3xl max-w-full basis-1/2 pl-6">
      <Accordion>
        <MainAccordionItem instructionSection={instructionSections.spectators}>
          <SpectatorsAccordionItem />
        </MainAccordionItem>
        <MainAccordionItem instructionSection={instructionSections.runnerDropoffAndPickup}>
          <RunnerDropoffAndPickupAccordionItem />
        </MainAccordionItem>
        <MainAccordionItem instructionSection={instructionSections.buses}>
          <BusesAccordionItem />
        </MainAccordionItem>
      </Accordion>
    </div>
  );
}

function InstructionsSection() {
  return (
    <>
      <SectionHeading className={clsx("pt-6", getSubheaderStyle())}>Directions</SectionHeading>
      <div className="flex flex-col items-center justify-start gap-x-10 gap-y-8 lg:flex-row lg:items-start">
        <Instructions />
        <GreatParkParkingLots />
      </div>
    </>
  );
}

function MapLink({ location, includeWaypoint }: { location: string; includeWaypoint: boolean }) {
  return (
    <div>
      <ParagraphLink
        isExternal
        inheritTypography
        href={
          `https://www.google.com/maps/dir/?api=1&destination=${location}` +
          (includeWaypoint ? `&waypoints=${locations.waypoint}` : "")
        }
      >
        Google Maps
      </ParagraphLink>
      {includeWaypoint && (
        <p className="inline">
          {" "}
          (when getting to the intermediate waypoint on Jeffrey, click CONTINUE to continue to the
          Great Park, as explained above in red)
        </p>
      )}
    </div>
  );
}

function ModalLink({ instruction }: { instruction: ParkingInstructionType }) {
  return <InstructionModal instruction={instruction} />;
}

function DescriptionMapModalInDiv({ instruction }: { instruction: ParkingInstructionType }) {
  return (
    <div className="space-y-1">
      <p>{instruction.description}</p>
      <MapLink location={instruction.location} includeWaypoint={instruction.includeWaypoint} />
      <ModalLink instruction={instruction} />
    </div>
  );
}

function AccordionItem({
  accordionTitle,
  accordionTitleClassNameOverride,
  children,
}: {
  accordionTitle?: string;
  accordionTitleClassNameOverride?: string;
  children: ReactNode;
}) {
  return (
    <Accordion.Item key={accordionTitle} className="after:bg-neutral-900/15 last:after:hidden">
      <Accordion.Heading>
        <Accordion.Trigger className={accordionTitleClassNameOverride ?? "text-base font-normal"}>
          {accordionTitle}
          <Accordion.Indicator />
        </Accordion.Trigger>
      </Accordion.Heading>
      <Accordion.Panel>
        <Accordion.Body className="text-base text-foreground">{children}</Accordion.Body>
      </Accordion.Panel>
    </Accordion.Item>
  );
}

function SpectatorLotAccordionItem({ instruction }: { instruction: ParkingInstructionType }) {
  return (
    <AccordionItem accordionTitle={instruction.accordionTitle}>
      <DescriptionMapModalInDiv instruction={instruction} />
    </AccordionItem>
  );
}

function SpectatorLotPortolaAccordionItem() {
  return (
    <AccordionItem accordionTitle="Portola High School">
      <p>
        Shuttles leave Portola every 10 minutes from the Cadence lot and drop off at the Great Park
        in Lot 4.
      </p>
      <p>There are 3 parking entrance options:</p>{" "}
      <DescriptionMapModalInDiv instruction={instructions.freewayToPortolaEntrance1} />
      <DescriptionMapModalInDiv instruction={instructions.freewayToPortolaEntrance2} />
      <DescriptionMapModalInDiv instruction={instructions.freewayToPortolaEntrance3} />
    </AccordionItem>
  );
}

function ModalBodyList({ start, children }: { start?: number; children: ReactNode }) {
  return (
    <ol start={start ?? 1} className="list-outside list-decimal space-y-4 pl-6">
      {children}
    </ol>
  );
}

function ModalBodyInternal({ instruction }: { instruction: ParkingInstructionType }): ReactNode {
  return instruction === instructions.freewayToLot0 ? (
    <ModalBodyList>
      <li>Exit Interstate 5 or 405 at Jeffrey (not Sand Canyon!)</li>
      <li>North on Jeffrey</li>
      <li>Right on Trabuco</li>
      <li>Pass Sand Canyon where it turns into Great Park Blvd</li>
      <li>Right on Ridge Valley</li>
      <li>Left on Phantom</li>
      <li>Left into lot</li>
    </ModalBodyList>
  ) : instruction === instructions.freewayToLot1 ||
    instruction === instructions.freewayToTeamDropoff ? (
    <ModalBodyList>
      <li>Exit Interstate 5 or 405 at Jeffrey (not Sand Canyon!)</li>
      <li>North on Jeffrey</li>
      <li>Right on Trabuco</li>
      <li>Pass Sand Canyon where it turns into Great Park Blvd</li>
      <li>Right on Ridge Valley</li>
      <li>Left on Phantom</li>
      <li>Right into lot</li>
    </ModalBodyList>
  ) : instruction === instructions.freewayToLot2 ? (
    <>
      <ModalBodyList>
        <li>Exit Interstate 5 or 405 at Jeffrey (not Sand Canyon!)</li>
        <li>North on Jeffrey</li>
        <li>Right on Trabuco</li>
        <li>Pass Sand Canyon where it turns into Great Park Blvd</li>
        <li>Right on Ridge Valley</li>
      </ModalBodyList>
      <p className="pt-4">There are 2 possible entrances:</p>
      <ModalBodyList start={6}>
        <li>Left on Hornet</li>
        <li>Right into lot</li>
      </ModalBodyList>
      <p>[or]</p>
      <ModalBodyList start={6}>
        <li>Left on Corsair</li>
        <li>Left at roundabout onto Phantom</li>
        <li>Right into lot</li>
      </ModalBodyList>
    </>
  ) : instruction === instructions.freewayToLot3 ? (
    <ModalBodyList>
      <li>Exit Interstate 5 or 405 at Jeffrey (not Sand Canyon!)</li>
      <li>North on Jeffrey</li>
      <li>Right on Trabuco</li>
      <li>Pass Sand Canyon where it turns into Great Park Blvd</li>
      <li>Right on Beacon</li>
      <li>Right on Bosque</li>
      <li>Straight across roundabout at Hornet to stay on Bosque</li>
      <li>First left</li>
      <li>Pass Hornet</li>
      <li>Follow signs to Lot 3 and soccer stadium</li>
    </ModalBodyList>
  ) : instruction === instructions.freewayToLot4 ||
    instruction === instructions.freewayToRunnerDropoffAndPickup ? (
    <ModalBodyList>
      <li>Exit Interstate 5 or 405 at Jeffrey (not Sand Canyon!)</li>
      <li>North on Jeffrey</li>
      <li>Right on Trabuco</li>
      <li>Pass Sand Canyon where it turns into Great Park Blvd</li>
      <li>Straight across roundabout at Bosque to stay on Great Park Blvd</li>
      <li>Right into lot</li>
    </ModalBodyList>
  ) : instruction === instructions.freewayToLot5 ? (
    <ModalBodyList>
      <li>Exit Interstate 5 or 405 at Jeffrey (not Sand Canyon!)</li>
      <li>North on Jeffrey</li>
      <li>Right on Trabuco</li>
      <li>Pass Sand Canyon where it turns into Great Park Blvd</li>
      <li>Straight across roundabout at Bosque to stay on Great Park Blvd</li>
      <li>Right at roundabout onto Skyhawk</li>
      <li>Right into lot</li>
    </ModalBodyList>
  ) : instruction === instructions.freewayToLot6 ? (
    <ModalBodyList>
      <li>Exit Interstate 5 or 405 at Jeffrey (not Sand Canyon!)</li>
      <li>North on Jeffrey</li>
      <li>Right on Trabuco</li>
      <li>Pass Sand Canyon where it turns into Great Park Blvd</li>
      <li>Straight across roundabout at Bosque to stay on Great Park Blvd</li>
      <li>Right at roundabout onto Skyhawk</li>
      <li>Right on Marine Way</li>
      <li>Right into lot</li>
    </ModalBodyList>
  ) : instruction === instructions.freewayToLot7 ? (
    <ModalBodyList>
      <li>Exit Interstate 5 or 405 at Jeffrey (not Sand Canyon!)</li>
      <li>North on Jeffrey</li>
      <li>Right on Trabuco</li>
      <li>Pass Sand Canyon where it turns into Great Park Blvd</li>
      <li>Straight across roundabout at Bosque to stay on Great Park Blvd</li>
      <li>Right at roundabout onto Skyhawk</li>
      <li>Right on Marine Way</li>
      <li>Right into lot</li>
    </ModalBodyList>
  ) : instruction === instructions.freewayToLot8 ? (
    <ModalBodyList>
      <li>Exit Interstate 5 or 405 at Jeffrey (not Sand Canyon!)</li>
      <li>North on Jeffrey</li>
      <li>Right on Trabuco</li>
      <li>Pass Sand Canyon where it turns into Great Park Blvd</li>
      <li>Straight across roundabout at Bosque to stay on Great Park Blvd</li>
      <li>Right at roundabout onto Skyhawk</li>
      <li>Left into lot</li>
    </ModalBodyList>
  ) : instruction === instructions.freewayToPortolaEntrance1 ? (
    <ModalBodyList>
      <li>Exit Interstate 5 or 405 at Jeffrey (not Sand Canyon!)</li>
      <li>North on Jeffrey</li>
      <li>Right on Trabuco</li>
      <li>Pass Sand Canyon where it turns into Great Park Blvd</li>
      <li>Left at roundabout onto Bosque</li>
      <li>Right on Cadence</li>
      <li>Straight across roundabout at Pusan to stay on Cadence</li>
      <li>Left on Chinon</li>
      <li>Right into lot</li>
    </ModalBodyList>
  ) : instruction === instructions.freewayToPortolaEntrance2 ? (
    <ModalBodyList>
      <li>Exit Interstate 5 or 405 at Jeffrey (not Sand Canyon!)</li>
      <li>North on Jeffrey</li>
      <li>Right on Trabuco</li>
      <li>Pass Sand Canyon where it turns into Great Park Blvd</li>
      <li>Left at roundabout onto Bosque</li>
      <li>Right on Cadence</li>
      <li>Straight across roundabout at Pusan to stay on Cadence</li>
      <li>Pass Chinon to stay on Cadence</li>
      <li>Left into lot</li>
    </ModalBodyList>
  ) : instruction === instructions.freewayToPortolaEntrance3 ? (
    <ModalBodyList>
      <li>Exit Interstate 5 or 405 at Jeffrey (not Sand Canyon!)</li>
      <li>North on Jeffrey</li>
      <li>Right on Trabuco</li>
      <li>Pass Sand Canyon where it turns into Great Park Blvd</li>
      <li>Left at roundabout onto Bosque</li>
      <li>Right on Cadence</li>
      <li>Straight across roundabout at Pusan to stay on Cadence</li>
      <li>Pass Chinon to stay on Cadence</li>
      <li>Left on Merit</li>
      <li>Left into lot</li>
    </ModalBodyList>
  ) : instruction === instructions.busStagingAreaToTeamPickup ? (
    <ModalBodyList>
      <li>Exit staging area on Valley Oak and turn right</li>
      <li>Right on Irvine Center Drive</li>
      <li>Left on Sand Canyon</li>
      <li>Right on Marine Way</li>
      <li>Left on Ridge Valley</li>
      <li>Right on Phantom</li>
      <li>Right into lot</li>
    </ModalBodyList>
  ) : instruction === instructions.teamDropoffToBusStagingArea ? (
    <ModalBodyList>
      <li>Exit Lot 1 on Phantom and turn left</li>
      <li>Right on Ridge Valley</li>
      <li>Left on Great Park Blvd</li>
      <li>Left on Sand Canyon</li>
      <li>Drive to Waterworks and turn right into lot</li>
      <li>Follow signs to staging area</li>
    </ModalBodyList>
  ) : (
    <></>
  );
}

function Alerts({ dateNow }: { dateNow: number }) {
  return (
    <div className="mx-auto max-w-2xl space-y-6 pt-6">
      <div>
        <StyledAlert status="danger" includeIndicator={true} isBaseSize={true}>
          <div className="flex flex-col justify-start gap-x-10 gap-y-4 lg:flex-row">
            <div className="space-y-2 lg:basis-3/5">
              <p>
                <span className="font-extrabold">DO NOT</span> exit Interstate 5 or 405 at Sand
                Canyon. You will hit 30-min gridlock. You must exit Jeffrey, instead.
              </p>
              <p>
                Use the Google Maps links below. They force you through Jeffrey by including an{" "}
                <span className="font-bold">intermediate waypoint</span>. When getting to the
                waypoint, click CONTINUE in Google Maps to continue to the Great Park.
              </p>
            </div>
            <div className="relative aspect-3741/3614 max-h-56 w-full max-w-56 lg:basis-2/5">
              <Image
                fill
                src={directionsGridlock}
                quality={100}
                placeholder="blur"
                alt="Directions Gridlock"
                className="rounded-lg border border-slate-300 object-contain shadow-lg"
              />
            </div>
          </div>
        </StyledAlert>
      </div>
      <div>
        <StyledAlert status="accent" includeIndicator={true} isBaseSize={true}>
          <div className="space-y-2">
            <p>
              Parking passes <span className="font-bold">must be purchased online</span> prior to
              arriving at the {siteConfig.greatPark}. No parking passes will be sold onsite.
            </p>
            {dateNow < dates.parkingPassPurchaseDateParts.time && (
              <p>
                Passes will be available for purchase on this page starting{" "}
                <span className="font-semibold">
                  {dates.parkingPassPurchaseDateParts.monthDayLong}
                </span>
                .
              </p>
            )}
          </div>
        </StyledAlert>
      </div>
    </div>
  );
}

function GreatParkParkingLots() {
  return (
    <div className="w-full basis-1/2">
      <div className="max-h-2xl relative mx-auto aspect-1357/957 w-full max-w-2xl lg:mx-0">
        <Image
          fill
          src={greatParkParkingLots}
          quality={100}
          placeholder="blur"
          alt="Great Park Parking Lots"
          className="rounded-lg object-contain shadow-lg"
        />
      </div>
    </div>
  );
}

function ParkingLink({ href, description }: { href: string; description: string }) {
  return (
    <ButtonLink href={href} isExternal variant="secondary">
      Purchase {description}
    </ButtonLink>
  );
}

function SaturdayNightSoldOutModal() {
  return (
    <Modal>
      <StyledButton variant="secondary">Purchase Saturday Night</StyledButton>
      <Modal.Backdrop>
        <Modal.Container size="lg" placement="top" scroll="inside">
          <Modal.Dialog className="bg-surface">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading className="text-lg font-semibold">
                Saturday Night parking is{" "}
                <span className="font-black text-danger-soft-foreground">SOLD OUT</span>
              </Modal.Heading>
            </Modal.Header>
            <Modal.Body className="mt-4 space-y-3 text-base text-foreground">
              <p>Here are your options:</p>
              <ModalBodyList>
                <li>Carpool with someone you know that purchased a parking pass</li>
                <li>Call Uber or Lyft for a dropoff</li>
                <li>
                  If you&apos;re coming after 5 PM, you can park in{" "}
                  {instructions.freewayToLot8.accordionTitle}. You will pay when you arrive.
                </li>
              </ModalBodyList>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}

function ParkingPasses({ dateNow }: { dateNow: number }) {
  return (
    <>
      <SectionHeading className={clsx("pt-6", getSubheaderStyle())}>
        Parking Passes
      </SectionHeading>
      <div className="space-y-4 pl-6">
        <p>
          All vehicles (including school vans) must purchase a parking pass online for $20 + fee.
        </p>
        {dateNow < dates.parkingPassPurchaseDateParts.time && (
          <p>
            Return here for the link starting {dates.parkingPassPurchaseDateParts.monthDayLong}.
          </p>
        )}
      </div>
      {dateNow >= dates.parkingPassPurchaseDateParts.time && (
        <div className="flex flex-col flex-wrap gap-4 pt-2 pl-6 sm:flex-row sm:gap-6">
          <ParkingLink href={urls.parkingPasses.friday} description="Friday" />
          <ParkingLink href={urls.parkingPasses.saturdayMorning} description="Saturday Morning" />
          {/* <ParkingLink href={urls.parkingPasses.saturdayNight} description="Saturday Night" /> */}
          <SaturdayNightSoldOutModal />
        </div>
      )}
    </>
  );
}

export default function ParkingAndDirections({ dateNow }: { dateNow: number }) {
  return (
    <>
      <Alerts dateNow={dateNow} />
      <ParkingPasses dateNow={dateNow} />
      <InstructionsSection />
    </>
  );
}
