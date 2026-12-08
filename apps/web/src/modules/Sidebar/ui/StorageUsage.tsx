import { Label, Meter, ProgressCircle } from '@heroui/react'

const storage = {
  used: 6.3,
  total: 15,
}

export const StorageUsage = () => {
  return (
    <div className="mt-auto pt-6">
      <div className="border-border flex justify-center border-t pt-4 sm:hidden">
        <ProgressCircle
          aria-label={`Storage: ${storage.used} GB of ${storage.total} GB used`}
          value={storage.used}
          maxValue={storage.total}
        >
          <ProgressCircle.Track>
            <ProgressCircle.TrackCircle />
            <ProgressCircle.FillCircle />
          </ProgressCircle.Track>
        </ProgressCircle>
      </div>
      <div className="border-border hidden border-t px-2 pt-4 sm:block">
        <Meter value={storage.used} maxValue={storage.total}>
          <Label className="text-foreground text-xs font-medium">
            {storage.used} GB of {storage.total} GB used
          </Label>
          <Meter.Track className="mt-2">
            <Meter.Fill />
          </Meter.Track>
        </Meter>
      </div>
    </div>
  )
}
