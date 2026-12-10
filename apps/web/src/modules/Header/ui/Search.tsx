import { Label, SearchField } from '@heroui/react'

export const Search = () => {
  return (
    <SearchField name="search" className="min-w-0 flex-1 sm:max-w-sm" variant="secondary">
      <Label className="sr-only">Search files</Label>
      <SearchField.Group>
        <SearchField.SearchIcon />
        <SearchField.Input className="min-w-0" placeholder="Search files..." />
        <SearchField.ClearButton />
      </SearchField.Group>
    </SearchField>
  )
}
