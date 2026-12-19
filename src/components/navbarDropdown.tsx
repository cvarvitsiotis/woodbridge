"use client";

import { Dropdown, Button, Label } from "@heroui/react";

import {
  ChevronDown,
  CrownIcon,
  HandshakeIcon,
  FormatListBulletedIcon,
  HotelIcon,
  MapIcon,
  VideoLibraryIcon,
  HelpClinicIcon,
  OverviewIcon,
  RouteIcon,
  LiveTvIcon,
  GroupIcon,
  VerifiedIcon,
  StepIcon,
  LocalAtmIcon,
  ChatInfoIcon,
  HowToRegIcon,
  ApparelIcon,
} from "./icons";

import { PageType } from "@/types";
import { isCurrentPage, pages, siteConfig } from "@/config/site";
import clsx from "clsx";

export function DropdownItemIcon({ page }: { page: PageType }) {
  return page === pages.coachesIntro ? (
    <StepIcon />
  ) : page === pages.registration ? (
    <HowToRegIcon />
  ) : page === pages.entryFees ? (
    <LocalAtmIcon />
  ) : page === pages.preOrderTShirts ? (
    <ApparelIcon />
  ) : page === pages.raceDayInfo ? (
    <ChatInfoIcon />
  ) : page === pages.schedule ? (
    <OverviewIcon />
  ) : page === pages.courseAndVenueMap ? (
    <RouteIcon />
  ) : page === pages.courseAerialTour ? (
    <LiveTvIcon />
  ) : page === pages.participatingTeams ? (
    <GroupIcon />
  ) : page === pages.featuredEntries ? (
    <VerifiedIcon />
  ) : page === pages.about ? (
    <HelpClinicIcon />
  ) : page === pages.partners ? (
    <HandshakeIcon />
  ) : page === pages.galleries ? (
    <VideoLibraryIcon />
  ) : page === pages.hotels ? (
    <HotelIcon />
  ) : page === pages.parkingAndDirections ? (
    <MapIcon />
  ) : page === pages.raceResults ? (
    <FormatListBulletedIcon />
  ) : page === pages.allTimeLists ? (
    <CrownIcon />
  ) : null;
}

function NavbarDropdownTrigger({
  isMenu,
  pageParent,
  isHomePage,
  isActive,
}: {
  isMenu: boolean;
  pageParent: string;
  isHomePage: boolean;
  isActive: boolean;
}) {
  return (
    <Button
      className={clsx(
        "bg-transparent p-0 text-lg font-normal",
        isHomePage && !isMenu && siteConfig.showAmbientVideo
          ? "text-white"
          : isActive && "text-accent",
      )}
      variant="ghost"
    >
      {pageParent}
      <ChevronDown fill="currentColor" size={16} />
    </Button>
  );
}

export default function NavbarDropdown({
  pathname,
  isMenu,
  pageParent,
  pageItems,
  onAction,
}: {
  pathname: string;
  isMenu: boolean;
  pageParent: string;
  pageItems: PageType[];
  onAction: () => void;
}) {
  const isHomePage = pathname === pages.home.path;
  const isActive = pageItems.some((page) => isCurrentPage(page, pathname));

  return (
    <li>
      <Dropdown>
        <NavbarDropdownTrigger
          isMenu={isMenu}
          pageParent={pageParent}
          isHomePage={isHomePage}
          isActive={isActive}
        />
        <Dropdown.Popover className="max-w-full bg-surface">
          <Dropdown.Menu onAction={onAction}>
            {pageItems.map((page) => (
              <Dropdown.Item
                key={page.path}
                id={page.path}
                href={page.path}
                textValue={page.menuLabel}
              >
                <div className={clsx(isCurrentPage(page, pathname) && "text-accent")}>
                  <DropdownItemIcon page={page} />
                </div>
                <Label
                  className={clsx(
                    "text-lg font-normal",
                    isCurrentPage(page, pathname) && "text-accent",
                  )}
                >
                  {page.menuLabel}
                </Label>
              </Dropdown.Item>
            ))}
          </Dropdown.Menu>
        </Dropdown.Popover>
      </Dropdown>
    </li>
  );
}
