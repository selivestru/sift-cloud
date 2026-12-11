import { Button, Dropdown, Label, useOverlayState } from '@heroui/react'

import { FolderPlusIcon } from '~/common/assets/FolderPlusIcon'
import { PlusIcon } from '~/common/assets/PlusIcon'
import { useMediaQuery } from '~/common/hooks/useMediaQuery'
import { CreateFolderModal } from '~/modules/Folders'

export const NewDropdown = () => {
  const matches = useMediaQuery('(max-width: 640px)')

  const state = useOverlayState()

  return (
    <>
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
            <Dropdown.Item id="new-folder" textValue="New folder" onAction={() => state.open()}>
              <FolderPlusIcon />
              <Label>New folder</Label>
            </Dropdown.Item>
            {/*<Dropdown.Item id="upload-file" textValue="Upload file">
              <FileUploadIcon />
              <Label>Upload file</Label>
            </Dropdown.Item>
            <Dropdown.Item id="upload-folder" textValue="Upload folder">
              <FolderUploadIcon />
              <Label>Upload folder</Label>
            </Dropdown.Item> */}
          </Dropdown.Menu>
        </Dropdown.Popover>
      </Dropdown>

      <CreateFolderModal state={state} />
    </>
  )
}
