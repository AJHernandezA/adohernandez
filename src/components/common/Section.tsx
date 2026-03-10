import { cn } from '@/lib/utils'
import { Container } from './Container'

interface SectionProps {
  id?: string
  children: React.ReactNode
  className?: string
  containerClassName?: string
  noContainer?: boolean
}

export function Section({ id, children, className, containerClassName, noContainer }: SectionProps) {
  return (
    <section id={id} className={cn('py-section-sm md:py-section', className)}>
      {noContainer ? children : (
        <Container className={containerClassName}>{children}</Container>
      )}
    </section>
  )
}
