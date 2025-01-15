import React, { CSSProperties, ChangeEvent, useEffect, useState } from 'react'
import { direction } from '@/localization'
import clsx from 'clsx'
// import Image from 'next/image' // فقط برای Next.js
import closeIcon from '../assets/icons/close-circle.svg' // فقط برای Next.js;

export interface InputProps {
  dir?: CSSProperties['direction']
  focused?: boolean
  errorMessage?: string
  inputMode?: 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url'
  innerError?: string
  autoComplete?: string
  label?: string
  value?: string | number | null
  type?:
    | 'email'
    | 'number'
    | 'nationalcode'
    | 'mobile'
    | 'tel'
    | 'price'
    | 'password'
    | 'cardNo'
    | 'sheba'
    | 'regex'
    | 'text'
    | 'justText'
    | 'latinText'
  textAlign?:
    | 'inherit'
    | 'initial'
    | 'center'
    | 'end'
    | 'start'
    | 'left'
    | 'right'
    | 'revert'
    | 'justify'
  max?: string
  min?: string
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void
  maxLength?: number
  fontSize?: string
  minLength?: number
  required?: boolean
  margin?: string
  color?: string
  name?: string
  disabled?: boolean
  readOnly?: boolean
  placeholder?: string
  outputType?: 'string' | 'number'
  clearFlag?: boolean
  onChange?: (value: string) => void
  onFocus?: (value: string) => void
  onBlur?: (value: string) => void
  regex?: RegExp | string
  onContextMenu?: (event: React.MouseEvent<HTMLImageElement>) => void
}

export default function Input({
  label,
  type,
  required,
  readOnly,
  value,
  disabled,
  dir,
  placeholder,
  inputMode,
  errorMessage,
  max,
  min,
  maxLength,
  minLength,
  margin,
  clearFlag,
  name,
  color,
  textAlign,
  onChange,
  onKeyDown,
  onContextMenu,
}: InputProps) {
  const [innerState, setInnerState] = useState<string | number>(value || '')
  const [firstRender, setFirstRender] = useState<boolean>(false)
  const [isFocused, setIsFocused] = useState<boolean>(false)
  const [active, setActive] = useState<boolean>(false)
  const INPUT_ID = `misc-input-${Math.floor(Math.random() * 10000 + 1)}`
  const INPUT_NAME = name ? name : INPUT_ID
  const FIELDSET_ID = `misc-input-fieldset-${Math.floor(Math.random() * 10000 + 1)}`

  //  initial state
  useEffect(() => {
    setInnerState(value ? value : '')
    if (value !== undefined && value !== null && value !== '' && value !== 0) {
      setIsFocused(true)
    }
  }, [value])

  // clear flag
  useEffect(() => {
    if (firstRender) {
      setInnerState('')
      setFirstRender(true)
    }
  }, [clearFlag, firstRender])

  const onBlurHandler = (e: string | ChangeEvent<HTMLInputElement>) => {
    const value: string = typeof e === 'string' ? e : e.target.value
    setActive(false)
    if (value.length === 0) {
      setIsFocused(false)
    }
  }

  const onFocusHandler = () => {
    setActive(true)
    setIsFocused(true)
  }

  const borderClass = clsx({
    'border-neutral-95 border-1': disabled,
    'border-error-50 border-2': errorMessage && errorMessage.length > 0,
    'border-primary-40 border-2': active && !errorMessage && !disabled,
    'border-primary-80': !active && !errorMessage && !disabled,
    'border border-1': !disabled,
  })

  return (
    <div
      onClick={() => {
        if (!disabled) {
          document.getElementById(INPUT_ID)?.focus()
          setIsFocused(true)
          setActive(true)
        }
      }}
      className='relative w-full border-none'
      style={{
        margin: margin,
      }}
    >
      <fieldset
        className={clsx(
          'p-4 rounded absolute bottom-0 right-0 left-0 m-0 px-2 pointer-events-none overflow-hidden min-w-[0%] text-right',
          borderClass,
        )}
        id={FIELDSET_ID}
      >
        {label && (
          <legend
            className={clsx(
              'transition-all duration-200 ease-in-out font-poppins',
              isFocused
                ? 'text-end w-auto overflow-hidden text-[12px] invisible px-[7px] py-0'
                : 'float-none w-auto overflow-hidden block text-[0.75em] invisible max-w-[0.01px] transition-all duration-[50ms] ease-[cubic-bezier(0,0,0.2,1)] whitespace-nowrap p-0',
            )}
          >
            {<span className='text-error-40'>{label}</span>}
            {required && <span className='text-error-40'>*</span>}
          </legend>
        )}
      </fieldset>
      {label && (
        <div>
          <p
            className={`font-poppins absolute z-[1] transition-all duration-200 ease-[cubic-bezier(0.075, 0.82, 0.165, 1)] overflow-hidden text-ellipsis ${
              isFocused
                ? direction === 'ltr'
                  ? 'text-[12px] top-[-11px] left-4 right-0'
                  : 'text-[12px] top-[-12px] right-4 left-0'
                : direction === 'ltr'
                  ? 'text-[14px] top-[8px] left-[16px]'
                  : 'text-[14px] top-[6px] right-[16px]'
            }`}
          >
            {
              <span
                className={
                  disabled ? 'text-primary-95' : errorMessage ? 'text-error-40' : 'text-primary-40'
                }
              >
                {label}
              </span>
            }
            {required && <span className='text-error-40'>*</span>}
          </p>
        </div>
      )}
      <input
        readOnly={readOnly}
        id={INPUT_ID}
        name={INPUT_NAME}
        role='textbox'
        className='placeholder:text-[14px] placeholder:text-primary-95 h-[40px] font-poppins w-full border-none outline-none px-[16px]'
        inputMode={inputMode}
        autoComplete={'new-password'}
        color={color}
        value={innerState}
        type={
          type && ['number', 'nationalcode', 'cardNo', 'sheba'].includes(type)
            ? 'number'
            : type && ['tel'].includes(type)
              ? 'tel'
              : type && ['email'].includes(type)
                ? 'email'
                : type && ['mobile'].includes(type)
                  ? 'text'
                  : undefined
        }
        maxLength={maxLength}
        onChange={(e) => {
          if (onChange) {
            onChange(e.target.value)
          }
        }}
        max={max ? max : undefined}
        dir={dir}
        min={min ? min : undefined}
        minLength={minLength ? minLength : undefined}
        placeholder={isFocused ? placeholder : ''}
        disabled={disabled ? disabled : false}
        onBlur={(e: string | React.ChangeEvent<HTMLInputElement>) => onBlurHandler(e)}
        onFocus={() => onFocusHandler()}
        onKeyDown={onKeyDown}
      />
      {innerState && !disabled && !readOnly ? (
        <img
          src={closeIcon}
          className={clsx(
            'absolute top-[6px]',
            direction === 'ltr' ? 'right-[12px]' : 'left-[12px]',
          )}
        />
      ) : null}

      {innerState && !disabled && type && ['password'].includes(type) ? (
        <img
          onContextMenu={onContextMenu}
          className={clsx(
            'absolute top-[6px]',
            direction === 'ltr' ? 'right-[42px]' : 'left-[42px]',
          )}
          src={'../assets/icons/close-circle.svg'}
        />
      ) : null}
      {errorMessage && errorMessage.length > 0 && (
        <p
          style={{
            textAlign: textAlign,
          }}
          className='text-[12px] text-error-40'
          color='error'
        >
          {errorMessage}
        </p>
      )}
    </div>
  )
}
