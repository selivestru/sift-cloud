import {
  Button,
  FieldError,
  Input,
  Modal,
  TextField,
  type UseOverlayStateReturn,
} from '@heroui/react'

import { ErrorAlert } from '~/common/ui/ErrorAlert'
import { Show } from '~/common/ui/Show'
import { SquareSpinner } from '~/common/ui/SquareSpinner'
import { getZodErrorMessage } from '~/common/utils/getZodErrorMessage'

import { useCreateFolderForm } from '../hooks/useCreateFolderForm'

interface CreateFolderModalProps {
  state: UseOverlayStateReturn
}

export const CreateFolderModal = ({ state }: CreateFolderModalProps) => {
  return (
    <Modal.Backdrop isOpen={state.isOpen} onOpenChange={(isOpen) => state.setOpen(isOpen)}>
      <Modal.Container placement="auto">
        <CreateFolderModalDialog state={state} />
      </Modal.Container>
    </Modal.Backdrop>
  )
}

const CreateFolderModalDialog = ({ state }: CreateFolderModalProps) => {
  const { form, submitError } = useCreateFolderForm(() => state.setOpen(false))

  return (
    <Modal.Dialog className="sm:max-w-100">
      <Modal.CloseTrigger />
      <Modal.Header>
        <Modal.Heading>New folder</Modal.Heading>
      </Modal.Header>
      <Modal.Body>
        <form
          noValidate
          id="create-folder-modal"
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            void form.handleSubmit()
          }}
        >
          <ErrorAlert title="Couldn’t create folder" message={submitError} />
          <form.Field name="name">
            {(field) => (
              <TextField
                aria-label="Folder name"
                name={field.name}
                validationBehavior="aria"
                value={field.state.value}
                onChange={field.handleChange}
                onBlur={field.handleBlur}
                isInvalid={field.state.meta.errors.length > 0}
              >
                <Input autoFocus variant="secondary" placeholder="Enter a folder name" />
                <FieldError>{getZodErrorMessage(field.state.meta.errors[0])}</FieldError>
              </TextField>
            )}
          </form.Field>
        </form>
      </Modal.Body>
      <Modal.Footer>
        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(isSubmitting) => (
            <>
              <Button type="button" variant="secondary" slot="close" isDisabled={isSubmitting}>
                Cancel
              </Button>
              <Button
                form="create-folder-modal"
                type="submit"
                isPending={isSubmitting}
                className="w-45"
              >
                {({ isPending }) => (
                  <>
                    <Show when={isPending}>
                      <SquareSpinner color="white" />
                    </Show>
                    {isPending ? 'Creating folder...' : 'Create folder'}
                  </>
                )}
              </Button>
            </>
          )}
        </form.Subscribe>
      </Modal.Footer>
    </Modal.Dialog>
  )
}
