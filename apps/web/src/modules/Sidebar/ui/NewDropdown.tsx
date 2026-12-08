import { Button, Dropdown, Label } from '@heroui/react'

import { FileUploadIcon } from '~/common/assets/FileUploadIcon'
import { FolderPlusIcon } from '~/common/assets/FolderPlusIcon'
import { FolderUploadIcon } from '~/common/assets/FolderUploadIcon'
import { PlusIcon } from '~/common/assets/PlusIcon'
import { useMediaQuery } from '~/common/hooks/useMediaQuery'

export const NewDropdown = () => {
  const matches = useMediaQuery('(max-width: 640px)')

  return (
    <Dropdown>
      <Button
        fullWidth
        isIconOnly={matches}
        type="button"
        size={matches ? 'md' : 'lg'}
        className="mt-9 shrink-0 justify-start gap-4 px-3 text-sm font-semibold"
      >
        <PlusIcon className="shrink-0" />
        <span className="sr-only sm:not-sr-only">New</span>
      </Button>
      <Dropdown.Popover>
        <Dropdown.Menu>
          <Dropdown.Item id="new-folder" textValue="New folder">
            <FolderPlusIcon />
            <Label>New folder</Label>
          </Dropdown.Item>
          <Dropdown.Item id="upload-file" textValue="Upload file">
            <FileUploadIcon />
            <Label>Upload file</Label>
          </Dropdown.Item>
          <Dropdown.Item id="upload-folder" textValue="Upload folder">
            <FolderUploadIcon />
            <Label>Upload folder</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  )
}
