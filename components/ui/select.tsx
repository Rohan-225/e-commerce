"use client"

import * as React from "react"
import { cn } from "cn"

type SelectContextValue = {
  value?: string
  onValueChange: (value: string) => void
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
  labels: Record<string, React.ReactNode>
  registerLabel: (value: string, label: React.ReactNode) => void
}

const SelectContext = React.createContext<SelectContextValue | null>(null)

function useSelectContext() {
  const context = React.useContext(SelectContext)
  if (!context) throw new Error("Select components must be used inside Select")
  return context
}

function Select({
  value,
  defaultValue,
  onValueChange,
  children,
}: {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  children: React.ReactNode
}) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const [open, setOpen] = React.useState(false)
  const [labels, setLabels] = React.useState<Record<string, React.ReactNode>>({})
  const selectedValue = value ?? internalValue

  const changeValue = (nextValue: string) => {
    setInternalValue(nextValue)
    onValueChange?.(nextValue)
    setOpen(false)
  }

  return (
    <SelectContext.Provider
      value={{
        value: selectedValue,
        onValueChange: changeValue,
        open,
        setOpen,
        labels,
        registerLabel: (itemValue, label) =>
          setLabels((current) => (current[itemValue] === label ? current : { ...current, [itemValue]: label })),
      }}
    >
      <div className="relative">{children}</div>
    </SelectContext.Provider>
  )
}

function SelectTrigger({ className, children, ...props }: React.ComponentProps<"button">) {
  const { open, setOpen } = useSelectContext()
  return (
    <button
      type="button"
      aria-haspopup="listbox"
      aria-expanded={open}
      className={cn("flex w-full items-center justify-between", className)}
      onClick={() => setOpen((current) => !current)}
      {...props}
    >
      {children}
    </button>
  )
}

function SelectValue({ placeholder = "Select an option", ...props }: { placeholder?: string } & React.ComponentProps<"span">) {
  const { value, labels } = useSelectContext()
  return <span {...props}>{(value && labels[value]) ?? placeholder}</span>
}

function SelectContent({ className, children, ...props }: React.ComponentProps<"div">) {
  const { open } = useSelectContext()
  if (!open) return null
  return (
    <div
      role="listbox"
      className={cn("absolute z-50 mt-1 min-w-full rounded-md border bg-popover p-1 text-popover-foreground shadow-md", className)}
      {...props}
    >
      {children}
    </div>
  )
}

function SelectItem({ className, value, children, ...props }: React.ComponentProps<"button"> & { value: string }) {
  const context = useSelectContext()
  React.useEffect(() => {
    context.registerLabel(value, children)
  }, [children, context, value])

  return (
    <button
      type="button"
      role="option"
      aria-selected={context.value === value}
      className={cn("flex w-full items-center rounded-sm px-2 py-1.5 text-left text-sm hover:bg-muted", className)}
      onClick={() => context.onValueChange(value)}
      {...props}
    >
      {children}
    </button>
  )
}

export { Select, SelectContent, SelectItem, SelectTrigger, SelectValue }
