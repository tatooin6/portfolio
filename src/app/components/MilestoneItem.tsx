"use client";

import { useState } from "react";
import { Milestone } from "./Timeline";
import { MdExpandMore, MdExpandLess, MdArrowForward } from "react-icons/md";
import { titleFormat } from "@/utils/dateUtils";
import Icon from "./common/Icon";
import { InteractiveTooltip } from "./common/Tooltip";
import { isTechnologyId, technologies } from "./common/technologies";

interface MilestoneItemProps {
  milestone: Milestone;
  isLast: boolean;
}

const MilestoneItem = ({ milestone, isLast }: MilestoneItemProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const company = milestone.company?.trim();
  const fullName = milestone.companyFullName?.trim();
  const technologyIds = Array.isArray(milestone.technologies)
    ? Array.from(new Set(milestone.technologies)).filter(isTechnologyId)
    : [];

  return (
    <li className={`${isLast ? "" : "mb-10"} ms-4`}>
      <div className="absolute -start-1.5 mt-1.5 h-3 w-3 rounded-full border border-theme-border bg-theme-surface"></div>
      <time className="mb-1 text-sm font-normal leading-none text-theme-border">
        <div className="flex flex-row">
          <span>{titleFormat(milestone.startDate)}</span>
          <div className="px-4">
            <MdArrowForward />
          </div>
          <span>{titleFormat(milestone.endDate)}</span>
        </div>
      </time>
      <div className="flex flex-wrap items-center gap-x-4">
        <h3 className="min-w-0 break-words text-lg font-semibold text-theme-secondary">
          {milestone.title}
        </h3>
        {company && (
          <span className="min-w-0 break-words text-sm font-medium text-theme-muted">
            {fullName && fullName !== company ? (
              <InteractiveTooltip text={fullName}>{company}</InteractiveTooltip>
            ) : company}
          </span>
        )}
      </div>
      <p className="mb-4 text-base font-normal text-theme-text">
        {milestone.summary}
      </p>
      {(milestone.extendedDescription || technologyIds.length > 0) && (
        <div>
          {isExpanded && milestone.extendedDescription && (
            <p className="mb-4 text-base font-normal text-theme-text">
              {milestone.extendedDescription}
            </p>
          )}
          {isExpanded && technologyIds.length > 0 && (
            <div className="mb-2">
              <h4 className="mb-2 text-sm font-medium text-theme-text">Technologies used</h4>
              <div className="flex flex-wrap gap-2">
                {technologyIds.map((id) => (
                  <Icon key={id} {...technologies[id]} compact />
                ))}
              </div>
            </div>
          )}
          <button
            type="button"
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded((isExp) => !isExp)}
            className="inline-flex items-center py-2 text-sm font-medium text-theme-subtle hover:text-theme-primary focus:z-10 focus:outline-none focus:text-theme-primary"
          >
            {isExpanded ? (
              <>
                See less
                <MdExpandLess className="text-xl" />
              </>
            ) : (
              <>
                See more
                <MdExpandMore className="text-xl" />
              </>
            )}
          </button>
        </div>
      )}
    </li>
  );
};

export default MilestoneItem;
