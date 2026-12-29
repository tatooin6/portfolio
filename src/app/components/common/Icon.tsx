import React from 'react'
import { IconType } from 'react-icons';
interface IconProps {
    icon: IconType;
    description: string;
    compact?: boolean;
}

const Icon = ({icon: IconComponent, description, compact}: IconProps) => {
  if (compact) {
    return (
      <div className="flex w-20 flex-col items-center gap-1 text-center text-xs text-theme-muted">
        <IconComponent className="text-[28px] text-theme-primary" aria-hidden="true" />
        <span>{description}</span>
      </div>
    )
  }

  return (
    <div className="relative group text-theme-primary">
        <IconComponent className='text-5xl' role="img" aria-label={description} />
        <span className="absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 rounded-md bg-theme-text px-2 py-1 text-xs text-theme-contrast group-hover:block">
         { description }
        </span>
    </div>
  )
}

export default Icon
