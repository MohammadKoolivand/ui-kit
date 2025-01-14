import React from 'react'
import clsx from 'clsx'

type ButtonProps = {
  text?: string
  onClick?: (
    event: React.MouseEvent<HTMLButtonElement> | React.TouchEvent<HTMLButtonElement>,
  ) => void
  className?: string
  disabled?: boolean
  icon?: React.ReactNode
  variant?: 'contained' | 'outlined' | 'text'
  color?: 'primary' | 'error' | 'success' | 'warning' | 'info'
}

const Button: React.FC<ButtonProps> = ({
  text,
  onClick,
  icon,
  className = '',
  disabled = false,
  variant = 'contained',
  color = 'primary',
}) => {
  const baseClasses =
    'gap-1 h-[40px] flex flex-row items-center justify-center font-poppins transition-all'

  const borderRadiusClass = text ? 'rounded-3xl px-[24px]' : 'rounded-[8px] px-[8px]'

  const disabledClasses = disabled ? 'cursor-not-allowed opacity-50' : ''

  const colorVariants = {
    contained: {
      primary: 'bg-primary-40 text-neutral-100',
      error: 'bg-error-40 text-neutral-100',
      success: 'bg-success-40 text-neutral-100',
      warning: 'bg-warning-40 text-neutral-100',
      info: 'bg-info-40 text-neutral-100',
    },
    outlined: {
      primary: 'border border-primary-40 text-primary-40',
      error: 'border border-error-40 text-error-40',
      success: 'border border-success-40 text-success-40',
      warning: 'border border-warning-40 text-warning-40',
      info: 'border border-info-40 text-info-40',
    },
    text: {
      primary: 'text-primary-40',
      error: 'text-error-40',
      success: 'text-success-40',
      warning: 'text-warning-40',
      info: 'text-info-40',
    },
  }

  const interactionVariants = {
    contained: {
      primary: 'hover:bg-primary-50 active:bg-primary-20 hover:shadow-button active:shadow-none',
      error: 'hover:bg-error-50 active:bg-error-20 hover:shadow-button active:shadow-none',
      success: 'hover:bg-success-50 active:bg-success-20 hover:shadow-button active:shadow-none',
      warning: 'hover:bg-warning-50 active:bg-warning-20 hover:shadow-button active:shadow-none',
      info: 'hover:bg-info-50 active:bg-info-20 hover:shadow-button active:shadow-none',
    },
    outlined: {
      primary: 'hover:bg-primary-99 active:bg-primary-95',
      error: 'hover:bg-error-99 active:bg-error-95',
      success: 'hover:bg-success-99 active:bg-success-95',
      warning: 'hover:bg-warning-99 active:bg-warning-95',
      info: 'hover:bg-info-99 active:bg-info-95',
    },
    text: {
      primary: 'hover:bg-primary-99 active:bg-primary-95',
      error: 'hover:bg-error-99 active:bg-error-95',
      success: 'hover:bg-success-99 active:bg-success-95',
      warning: 'hover:bg-warning-99 active:bg-warning-95',
      info: 'hover:bg-info-99 active:bg-info-95',
    },
  }

  const finalClasses = clsx(
    baseClasses,
    borderRadiusClass,
    disabledClasses,
    colorVariants[variant]?.[color],
    !disabled && interactionVariants[variant]?.[color],
    className,
  )

  return (
    <button onClick={onClick} disabled={disabled} className={finalClasses}>
      {text && <p className='text-body font-poppins'>{text}</p>}
      {icon && icon}
    </button>
  )
}

export default Button
