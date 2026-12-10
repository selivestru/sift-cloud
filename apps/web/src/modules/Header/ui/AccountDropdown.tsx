import { Avatar, Dropdown, Label } from '@heroui/react'

export const AccountDropdown = () => {
  return (
    <Dropdown>
      <Dropdown.Trigger
        aria-label="Account menu"
        className="focus-visible:outline-focus focus-visible:outline-2"
      >
        <Avatar className="rounded-none" size="sm">
          <Avatar.Image
            alt=""
            src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg"
          />
          <Avatar.Fallback className="rounded-none">SC</Avatar.Fallback>
        </Avatar>
      </Dropdown.Trigger>
      <Dropdown.Popover placement="bottom end">
        <Dropdown.Menu>
          <Dropdown.Item id="profile" textValue="Profile">
            <Label>Profile</Label>
          </Dropdown.Item>
          <Dropdown.Item id="settings" textValue="Settings">
            <Label>Settings</Label>
          </Dropdown.Item>
          <Dropdown.Item id="sign-out" textValue="Sign out">
            <Label>Sign out</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  )
}
