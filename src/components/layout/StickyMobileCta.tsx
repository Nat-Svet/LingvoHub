import { scrollToId } from '@/lib/scroll'
import { Button } from '@/components/ui/Button'

export function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-surface-muted bg-surface-elevated/95 p-3 backdrop-blur-md sm:hidden">
      <Button
        variant="primary"
        className="w-full"
        onClick={() => scrollToId('lead-form')}
      >
        Начать бесплатно
      </Button>
    </div>
  )
}
